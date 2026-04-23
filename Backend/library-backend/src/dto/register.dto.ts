import { IsNotEmpty, IsString, Length, IsIn } from "class-validator";

export class RegisterDto {
  @IsNotEmpty()
  @IsString()
  username!: string;

  @IsNotEmpty()
  @IsString()
  @Length(6, 50)
  password!: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(['admin', 'user'], { message: 'Role must be either admin or user' })
  role!: 'admin' | 'user';
}