import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

// Erro 5xx pode carregar detalhe interno, até a chave do banco. O motivo vai
// para o log, sem as chaves, e o visitante recebe uma mensagem genérica.
@Catch()
export class InternalErrorFilter extends BaseExceptionFilter {
  private readonly log = new Logger(InternalErrorFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const status = this.getStatus(exception);

    if (status < 500) {
      super.catch(exception, host);
      return;
    }

    const reason =
      exception instanceof Error
        ? (exception.stack ?? exception.message)
        : String(exception);
    this.log.error(redactKeys(reason));

    super.catch(new HttpException('Internal server error', status), host);
  }

  private getStatus(exception: unknown): number {
    if (exception instanceof HttpException) {
      return exception.getStatus();
    }
    // Erros do Express, como JSON inválido, trazem o próprio statusCode.
    return this.isHttpError(exception)
      ? Number(exception.statusCode)
      : HttpStatus.INTERNAL_SERVER_ERROR;
  }
}

export function redactKeys(text: string): string {
  return text
    .replace(/sb_secret_[\w-]*(\s+[\w-]{20,})?/g, 'sb_secret_[oculta]')
    .replace(/eyJ[\w-]+(\.[\w-]+)*/g, '[token oculto]');
}
