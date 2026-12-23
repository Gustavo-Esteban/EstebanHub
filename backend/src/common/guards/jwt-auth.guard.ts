import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { SupabaseClient, User } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../../config/supabase.config';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(@Inject(SUPABASE_CLIENT) private supabase: SupabaseClient) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }

    const user = await this.getUser(token);

    // Ter conta não basta. O papel vem de app_metadata, que o próprio usuário não
    // consegue alterar (user_metadata ele consegue). Ver docs/supabase-seguranca.sql.
    if (user.app_metadata?.role !== 'admin') {
      throw new ForbiddenException('Admin access required');
    }

    // Anexa o usuário ao request para uso posterior
    request.user = user;
    return true;
  }

  private async getUser(token: string): Promise<User> {
    try {
      const { data, error } = await this.supabase.auth.getUser(token);

      if (error || !data.user) {
        throw new UnauthorizedException('Invalid token');
      }

      return data.user;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const authorization = request.headers.authorization;
    if (!authorization) {
      return undefined;
    }
    const [type, token] = authorization.split(' ');
    return type === 'Bearer' ? token : undefined;
  }
}
