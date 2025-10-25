import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class AttendancesService {
  constructor(private prisma: PrismaService) {}

  async create(createAttendanceDto: CreateAttendanceDto) {
    return this.prisma.attendance.create({
      data: {
        ...createAttendanceDto,
        date: new Date(createAttendanceDto.date),
      },
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.attendance.findMany({
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.attendance.findUnique({
      where: { id },
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });
  }

  async findByStudentGroup(studentGroupId: number) {
    return this.prisma.attendance.findMany({
      where: { student_group_id: studentGroupId },
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });
  }

  async findByDate(date: string) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return this.prisma.attendance.findMany({
      where: {
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });
  }

  async update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    const updateData: any = { ...updateAttendanceDto };
    
    if (updateAttendanceDto.date) {
      updateData.date = new Date(updateAttendanceDto.date);
    }

    return this.prisma.attendance.update({
      where: { id },
      data: updateData,
      include: {
        studentGroup: {
          include: {
            student: true,
            group: {
              include: {
                course: true,
              },
            },
          },
        },
      },
    });
  }

  async remove(id: number) {
    return this.prisma.attendance.delete({
      where: { id },
    });
  }

  async getAttendanceStats(studentGroupId: number) {
    const total = await this.prisma.attendance.count({
      where: { student_group_id: studentGroupId },
    });

    const present = await this.prisma.attendance.count({
      where: { 
        student_group_id: studentGroupId,
        status: 'PRESENT',
      },
    });

    const absent = await this.prisma.attendance.count({
      where: { 
        student_group_id: studentGroupId,
        status: 'ABSENT',
      },
    });

    const late = await this.prisma.attendance.count({
      where: { 
        student_group_id: studentGroupId,
        status: 'LATE',
      },
    });

    const excused = await this.prisma.attendance.count({
      where: { 
        student_group_id: studentGroupId,
        status: 'EXCUSED',
      },
    });

    return {
      total,
      present,
      absent,
      late,
      excused,
      attendanceRate: total > 0 ? ((present + late) / total * 100).toFixed(2) : '0.00',
    };
  }
}