import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'
import { RegisterDto } from './dto/register.dto'
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) { }

    async register(data: RegisterDto) {
        const existingUser = await this.prisma.user.findUnique({
            where: {
                email: data.email,
            },
        })

        if (existingUser) {
            throw new Error('User already exists')
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword, // ⚠️ hashed password
                role: data.role,
            }
        })

        const {password, ...userWithoutPassword} = user;

        return userWithoutPassword;
    }

    login(): string {
        return 'This action logs in a user'
    }

    getMe(): string {
        return 'This action returns the current user'
    }
}
