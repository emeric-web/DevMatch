import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getUser(id: string): string {
    return `This action returns user with ID: ${id}`;
  }

  updateProfile(id: string): string {
    return `This action updates profile for user with ID: ${id}`;
  }
}
