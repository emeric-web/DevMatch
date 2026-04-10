import { Controller, Get, Param, Put } from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  @Get(':id')
  getUser(@Param('id') id: string): string {
    return this.usersService.getUser(id);
  }

  @Put('profile')
  updateProfile(@Param('id') id: string): string {
    return this.usersService.updateProfile(id);
  }
}
