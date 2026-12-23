import { InternalServerErrorException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { EmailService } from '../email/email.service';
import { LeadsService } from './leads.service';

const dto = { name: 'Ana', email: 'ana@example.com', message: 'Oi' };

function setup(dbResult: unknown, emailSent: boolean) {
  const query = {
    insert: () => query,
    select: () => query,
    abortSignal: () => query,
    single: () => Promise.resolve(dbResult),
  };
  const sendLeadNotification = jest.fn().mockResolvedValue(emailSent);
  const service = new LeadsService(
    { from: () => query } as unknown as SupabaseClient,
    { sendLeadNotification } as unknown as EmailService,
  );
  return { service, sendLeadNotification };
}

describe('LeadsService.create', () => {
  beforeEach(() => jest.spyOn(console, 'error').mockImplementation());
  afterEach(() => jest.restoreAllMocks());

  it('saves the lead and notifies once', async () => {
    const saved = { id: '1', ...dto };
    const { service, sendLeadNotification } = setup({ data: saved, error: null }, true);

    await expect(service.create(dto)).resolves.toEqual(saved);
    expect(sendLeadNotification.mock.calls).toEqual([[saved]]);
  });

  it('still succeeds when the lead is saved but the email fails', async () => {
    const saved = { id: '1', ...dto };
    const { service } = setup({ data: saved, error: null }, false);

    await expect(service.create(dto)).resolves.toEqual(saved);
  });

  it('delivers the lead by email when the database is down', async () => {
    const { service, sendLeadNotification } = setup(
      { data: null, error: { message: 'fetch failed' } },
      true,
    );

    await expect(service.create(dto)).resolves.toEqual(dto);
    expect(sendLeadNotification).toHaveBeenCalledWith(dto, { saved: false });
  });

  it('reports an error when both database and email fail', async () => {
    const { service } = setup({ data: null, error: { message: 'fetch failed' } }, false);

    await expect(service.create(dto)).rejects.toThrow(InternalServerErrorException);
  });
});
