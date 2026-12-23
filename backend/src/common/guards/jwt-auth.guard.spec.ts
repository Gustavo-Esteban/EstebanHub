import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { JwtAuthGuard } from './jwt-auth.guard';

function setup(user: unknown, authorization?: string) {
  const request: { headers: { authorization?: string }; user?: unknown } = {
    headers: { authorization },
  };
  const guard = new JwtAuthGuard({
    auth: {
      getUser: () =>
        Promise.resolve({
          data: { user },
          error: user ? null : { message: 'bad jwt' },
        }),
    },
  } as unknown as SupabaseClient);
  const context = {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
  return { request, activate: () => guard.canActivate(context) };
}

describe('JwtAuthGuard', () => {
  it('rejects a request without a token', async () => {
    await expect(setup(null).activate()).rejects.toThrow(UnauthorizedException);
  });

  it('rejects an invalid token', async () => {
    await expect(setup(null, 'Bearer x').activate()).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects a logged-in user who is not an admin', async () => {
    const { request, activate } = setup(
      { app_metadata: { provider: 'email' } },
      'Bearer x',
    );

    await expect(activate()).rejects.toThrow(ForbiddenException);
    expect(request.user).toBeUndefined();
  });

  it('ignores a role the user wrote in their own metadata', async () => {
    const user = { app_metadata: {}, user_metadata: { role: 'admin' } };

    await expect(setup(user, 'Bearer x').activate()).rejects.toThrow(
      ForbiddenException,
    );
  });

  it('accepts an admin', async () => {
    const admin = { app_metadata: { role: 'admin' } };
    const { request, activate } = setup(admin, 'Bearer x');

    await expect(activate()).resolves.toBe(true);
    expect(request.user).toBe(admin);
  });
});
