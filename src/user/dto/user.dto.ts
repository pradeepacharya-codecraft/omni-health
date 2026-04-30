// import { Type } from 'class-transformer';
// import {
//   IsEmail,
//   IsNotEmpty,
//   IsString,
//   IsOptional,
//   IsBoolean,
//   Length,
//   MaxLength,
//   MinLength,
//   IsDate,
//   IsNumber,
// } from 'class-validator';

// export class IUserDto {
//   id!: number;
//   fName!: string;
//   lName?: string;
//   email!: string;
//   password!: string;
//   isActive!: boolean;
//   createdAt!: Date;
//   updatedAt!: Date;
// }

// export class UserDto implements IUserDto {
//   @IsNumber()
//   id!: number;
//   //Decorators attach metadata (not “based on validation”, but “for validation rules”)
//   @IsString({ message: 'Firs name must be a string' })
//   @IsNotEmpty({ message: 'First name is required' })
//   @Length(2, 20, {
//     message: 'First name must be between 2 and 20 characters',
//   })
//   fName!: string;

//   @IsString()
//   @IsOptional()
//   @MaxLength(20)
//   lName?: string;

//   @IsEmail()
//   @IsNotEmpty()
//   email!: string;

//   @IsString()
//   @MinLength(6)
//   @MaxLength(20)
//   @IsNotEmpty()
//   password!: string;

//   @IsBoolean()
//   isActive!: boolean;

//   @Type(() => Date)
//   @IsDate()
//   createdAt!: Date;

//   @Type(() => Date)
//   @IsDate()
//   updatedAt!: Date;
// }
import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsOptional,
  IsBoolean,
  Length,
  MaxLength,
  MinLength,
  IsDate,
  IsNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class IUserDto {
  id!: number;
  fName!: string;
  lName?: string;
  email!: string;
  password!: string;
  isActive!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}

export class UserDto implements IUserDto {
  @IsNumber()
  @ApiProperty({
    description: 'Unique identifier for the user',
    example: 1,
  })
  id!: number;

  @IsString({ message: 'First name must be a string' })
  @IsNotEmpty({ message: 'First name is required' })
  @Length(2, 20, {
    message: 'First name must be between 2 and 20 characters',
  })
  @ApiProperty({
    description: 'First name of the user',
    example: 'Pradeep',
  })
  fName!: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  @ApiPropertyOptional({
    description: 'Last name of the user (optional)',
    example: 'Acharya',
  })
  lName?: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    description: 'Email address of the user',
    example: 'pradeep@example.com',
  })
  email!: string;

  @IsString()
  @MinLength(6)
  @MaxLength(20)
  @IsNotEmpty()
  @ApiProperty({
    description: 'Password for the user account (6–20 characters)',
    example: 'securePass123',
  })
  password!: string;

  @IsBoolean()
  @ApiProperty({
    description: 'Indicates whether the user account is active',
    example: true,
  })
  isActive!: boolean;

  @Type(() => Date)
  @IsDate()
  @ApiProperty({
    description: 'Timestamp when the user was created',
    example: '2026-04-30T10:00:00.000Z',
  })
  createdAt!: Date;

  @Type(() => Date)
  @IsDate()
  @ApiProperty({
    description: 'Timestamp when the user was last updated',
    example: '2026-04-30T12:00:00.000Z',
  })
  updatedAt!: Date;
}
