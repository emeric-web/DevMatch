import { IsEmail, IsEnum, MinLength } from 'class-validator'

export enum UserRole {
    FREELANCE = 'FREELANCE',
    COMPANY = 'COMPANY',
}

export class RegisterDto {
    @IsEmail()
    email!: string

    @MinLength(6)
    password!: string

    @IsEnum(UserRole)
    role!: UserRole
}

export class LoginDto {
    @IsEmail()
    email!: string

    @MinLength(6)
    password!: string
}