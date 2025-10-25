import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class CreateStudentGroupDto {
  @ApiProperty({
    example: 1,
    description: 'Guruh (Group) ID raqami',
  })
  @IsInt()
  group_id: number;

  @ApiProperty({
    example: 1,
    description: 'Talaba (Student) ID raqami',
  })
  @IsInt()
  student_id: number;
}