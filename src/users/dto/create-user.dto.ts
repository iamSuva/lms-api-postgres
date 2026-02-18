import { IsNotEmpty, IsString, IsEmail, MinLength } from 'class-validator';
export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @MinLength(6)
    password: string;
}
