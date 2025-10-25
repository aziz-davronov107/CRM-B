import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEmail, IsEnum, IsInt, IsDateString } from 'class-validator';

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
}

export class CreateTeacherDto {
    @ApiProperty({
        example: 'Davronov Azizbek',
        description: 'Ustozning toliq ismi',
    })
    @IsString()
    fullname: string;

    @ApiProperty({
        enum: Gender,
        example: Gender.MALE,
        description: 'Ustoz jinsi (MALE yoki FEMALE)',
    })
    @IsEnum(Gender)
    gender: Gender;

    @ApiPropertyOptional({
        example: 'azizbek.davronov@example.com',
        description: 'Ustoz email manzili (ixtiyoriy)',
    })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({
        example: '+998901234567',
        description: 'Telefon raqami (ixtiyoriy)',
    })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({
        example: 'https://cdn.site.com/azizbek.jpg',
        description: 'Ustoz rasmi URL (ixtiyoriy)',
    })
    @IsOptional()
    @IsString()
    photo?: string;

    @ApiPropertyOptional({
        example: '1998-03-25',
        description: 'Tugilgan sana (YYYY-MM-DD formatida)',
    })
    @IsOptional()
    @IsDateString()
    birthday?: Date;

    @ApiProperty({
        example: 'securePassword123',
        description: 'Ustoz paroli',
    })
    @IsString()
    password: string;

    @ApiProperty({
        example: 3,
        description: 'Ustoz ishlayotgan filial (branch) ID raqami',
    })
    @IsInt()
    branch_id: number;

    @ApiPropertyOptional({
        example: 0,
        description: 'Ustozning tangalari (ixtiyoriy)',
    })
    @IsOptional()
    @IsInt()
    coin?: number;

    @ApiPropertyOptional({
        example: 'ACTIVE',
        description: 'Ustozning holati (ixtiyoriy)',
    })
    @IsOptional()
    @IsString()
    status?: string;

    @ApiPropertyOptional({
        example: 'Matematika boyicha yetakchi ustoz Davronov Azizbek',
        description: 'Ustoz haqida qoshimcha malumot (ixtiyoriy)',
    })
    @IsOptional()
    @IsString()
    description?: string;
}