import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findById(id: number) {
        const user = await this.prisma.user.findUnique({
            where: { id },
        })

        if (!user) return null

        const { password, ...result } = user
        return result
    }

    getUser(email: string): Promise<any> {
        console.log(`This action returns a user with email: ${email}`);
        return this.prisma.user.findUnique({ where: { email } })
    }

    updateProfile(id: string): string {
        return `This action updates profile for user with ID: ${id}`;
    }
}
