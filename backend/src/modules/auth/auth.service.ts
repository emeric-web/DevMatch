import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  register(): string {
    return 'This action registers a new user';
  }

  login(): string {
    return 'This action logs in a user';
  }

  getMe(): string {
    return 'This action returns the current user';
  }
}
