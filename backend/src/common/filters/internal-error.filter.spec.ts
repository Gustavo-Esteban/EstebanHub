import {
  Controller,
  Get,
  INestApplication,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { AddressInfo } from 'net';
import { InternalErrorFilter } from './internal-error.filter';

const KEY = 'sb_secret_AbCdE\nfGhIjKlMnOpQrStUv_WxYz0123';

@Controller()
class FailingController {
  @Get('internal')
  internal() {
    throw new InternalServerErrorException(`"${KEY}" is an invalid header`);
  }

  @Get('unknown')
  unknown() {
    throw new Error(KEY);
  }

  @Get('missing')
  missing() {
    throw new NotFoundException('Settings not found');
  }
}

describe('InternalErrorFilter', () => {
  let app: INestApplication;
  let url: string;
  let log: jest.SpyInstance;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [FailingController],
      providers: [{ provide: APP_FILTER, useClass: InternalErrorFilter }],
    }).compile();
    app = module.createNestApplication();
    await app.listen(0, '127.0.0.1');
    const server = app.getHttpServer() as { address(): AddressInfo };
    url = `http://127.0.0.1:${server.address().port}`;
    log = jest.spyOn(Logger.prototype, 'error').mockImplementation();
  });

  afterAll(() => app.close());

  it.each(['internal', 'unknown'])(
    'hides the reason and the key from the visitor (%s)',
    async (path) => {
      log.mockClear();
      const response = await fetch(`${url}/${path}`);

      expect(response.status).toBe(500);
      expect(await response.text()).not.toMatch(/sb_secret|fGhIj|header/);
      expect(log).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(log.mock.calls)).toContain('sb_secret_[oculta]');
      expect(JSON.stringify(log.mock.calls)).not.toContain('fGhIj');
    },
  );

  it('keeps 4xx messages', async () => {
    const response = await fetch(`${url}/missing`);

    expect(response.status).toBe(404);
    expect(await response.text()).toContain('Settings not found');
  });

  it('keeps the status of invalid JSON', async () => {
    const response = await fetch(`${url}/internal`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{',
    });

    expect(response.status).toBe(400);
  });
});
