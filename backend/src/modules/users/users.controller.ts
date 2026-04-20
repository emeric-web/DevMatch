import { Controller, Get, Param, Put, Req, UseGuards } from '@nestjs/common'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.gard'
import { UsersService } from './users.service'
import { Request } from 'express'

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @UseGuards(JwtAuthGuard)
    @Get('me')
    me(@Req() req: Request & { user: any }) {
        return this.usersService.findById(req.user.sub)
    }

    @Put('profile')
    updateProfile(@Param('id') id: string): string {
        return this.usersService.updateProfile(id);
    }
}