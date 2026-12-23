import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';

const SEND_TIMEOUT_MS = 10_000;

interface LeadEmail {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
}

@Injectable()
export class EmailService {
  private transporter: Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('EMAIL_HOST'),
      port: this.configService.get('EMAIL_PORT'),
      secure: true,
      connectionTimeout: SEND_TIMEOUT_MS,
      greetingTimeout: SEND_TIMEOUT_MS,
      socketTimeout: SEND_TIMEOUT_MS,
      auth: {
        user: this.configService.get('EMAIL_USER'),
        pass: this.configService.get('EMAIL_PASSWORD'),
      },
    });
  }

  /**
   * Envia o aviso de novo lead. Retorna true só se o provedor aceitou o e-mail.
   * `saved: false` avisa que o lead não está no painel (banco indisponível).
   */
  async sendLeadNotification(
    lead: LeadEmail,
    { saved = true }: { saved?: boolean } = {},
  ): Promise<boolean> {
    const notificationEmail = this.configService.get('NOTIFICATION_EMAIL');
    const emailFrom = this.configService.get('EMAIL_FROM');
    const resendApiKey = this.configService.get('RESEND_API_KEY');

    if (!notificationEmail || !emailFrom) {
      console.error('Email configuration is missing NOTIFICATION_EMAIL or EMAIL_FROM');
      return false;
    }

    const subject = saved
      ? `🔔 Novo Lead: ${lead.name}`
      : `⚠️ Novo Lead (não salvo no painel): ${lead.name}`;
    const html = this.getLeadNotificationTemplate(lead, saved);

    if (resendApiKey) {
      return this.sendWithResend(resendApiKey, {
        from: emailFrom,
        to: [notificationEmail],
        subject,
        html,
      });
    }

    const mailOptions = {
      from: emailFrom,
      to: notificationEmail,
      subject,
      html,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log('Lead notification sent via SMTP');
      return true;
    } catch (error) {
      console.error('Error sending email via SMTP:', error);
      return false;
    }
  }

  private async sendWithResend(
    apiKey: string,
    payload: { from: string; to: string[]; subject: string; html: string },
  ): Promise<boolean> {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error('Error sending email via Resend:', response.status, text);
        return false;
      }

      console.log('Lead notification sent via Resend');
      return true;
    } catch (error) {
      console.error('Error sending email via Resend:', error);
      return false;
    }
  }

  // O formulário é público: o texto do visitante nunca entra como HTML no e-mail.
  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  private getLeadNotificationTemplate(rawLead: LeadEmail, saved: boolean): string {
    const lead = {
      name: this.escapeHtml(rawLead.name),
      email: this.escapeHtml(rawLead.email),
      phone: this.escapeHtml(rawLead.phone ?? ''),
      company: this.escapeHtml(rawLead.company ?? ''),
      message: this.escapeHtml(rawLead.message ?? '').replace(/\r?\n/g, '<br>'),
    };

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .field {
              margin-bottom: 20px;
              padding: 15px;
              background: white;
              border-radius: 5px;
              border-left: 4px solid #667eea;
            }
            .label {
              font-weight: bold;
              color: #667eea;
              margin-bottom: 5px;
            }
            .value {
              color: #333;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              color: #888;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🎯 Novo Lead Recebido!</h1>
            <p>EstebanHub - Sistema de Gestão de Leads</p>
          </div>

          <div class="content">
            ${
              saved
                ? ''
                : `
            <div style="margin-bottom: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #f0ad4e; border-radius: 5px;">
              <strong>⚠️ Este lead não foi salvo no painel.</strong><br>
              O banco de dados não respondeu. Guarde este e-mail: ele é o único registro do contato.
            </div>
            `
            }

            <div class="field">
              <div class="label">👤 Nome:</div>
              <div class="value">${lead.name}</div>
            </div>

            <div class="field">
              <div class="label">📧 Email:</div>
              <div class="value"><a href="mailto:${lead.email}">${lead.email}</a></div>
            </div>

            ${
              lead.phone
                ? `
            <div class="field">
              <div class="label">📱 Telefone:</div>
              <div class="value">${lead.phone}</div>
            </div>
            `
                : ''
            }

            ${
              lead.company
                ? `
            <div class="field">
              <div class="label">🏢 Empresa:</div>
              <div class="value">${lead.company}</div>
            </div>
            `
                : ''
            }

            ${
              lead.message
                ? `
            <div class="field">
              <div class="label">💬 Mensagem:</div>
              <div class="value">${lead.message}</div>
            </div>
            `
                : ''
            }

            <div style="margin-top: 30px; padding: 20px; background: #e3f2fd; border-radius: 5px; text-align: center;">
              <p style="margin: 0; color: #1976d2;">
                <strong>⚡ Ação Recomendada:</strong><br>
                Responda em até 24 horas para maximizar as chances de conversão!
              </p>
            </div>
          </div>

          <div class="footer">
            <p>Este email foi enviado automaticamente pelo sistema EstebanHub.</p>
            <p>Para gerenciar leads, acesse o painel administrativo.</p>
          </div>
        </body>
      </html>
    `;
  }
}
