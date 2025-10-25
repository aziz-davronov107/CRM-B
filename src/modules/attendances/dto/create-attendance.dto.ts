import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
}

export class CreateAttendanceDto {
  @ApiProperty({
    description: 'Student group ID',
    example: 1,
  })
  @IsInt()
  student_group_id: number;

  @ApiProperty({
    description: 'Attendance date',
    example: '2025-10-24',
  })
  @IsDateString()
  date: string;

  @ApiProperty({
    description: 'Attendance status',
    enum: AttendanceStatus,
    example: AttendanceStatus.PRESENT,
  })
  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;

  @ApiProperty({
    description: 'Optional note about attendance',
    example: 'Student was sick',
    required: false,
  })
  @IsOptional()
  @IsString()
  note?: string;
}