import { IsNotEmpty, IsString, IsInt, Min, IsIn } from "class-validator";

export class BookDto {
  @IsNotEmpty()
  @IsString()
  title!: string;

  @IsNotEmpty()
  @IsString()
  author!: string;

  @IsNotEmpty()
  @IsInt()
  @Min(0)
  publishedYear!: number;

  @IsNotEmpty()
  @IsIn(['available', 'borrowed'], { message: 'Status must be either available or borrowed' })
  status!: 'available' | 'borrowed';
}