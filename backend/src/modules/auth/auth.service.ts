import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'
import { LoginDto, RegisterDto } from './dto/register.dto'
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

    async login(data: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: data.email,
            },
        })

        if (!user) {
            throw new UnauthorizedException('Invalid credentials')
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials')
        }
        
        const {password, ...userWithoutPassword} = user;
        return userWithoutPassword;
    }

    getMe(): string {
        return 'This action returns the current user'
    }
}
