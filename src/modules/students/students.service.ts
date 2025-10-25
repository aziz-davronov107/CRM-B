import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) { }

  async create(data: CreateStudentDto) {
    return this.prisma.student.create({
      data: {
        fullname: data.fullname,
        email: data.email,
        password: data.password,
        phone: data.phone,
        gender: data.gender,
        photo: data.photo,
        birthday: data.birthday ? new Date(data.birthday) : null,
        status: data.status ?? 'ACTIVE',
        other_details: data.other_details ?? {},
        description: data.description,
      },
      include: {
        studentGroups: {
          include: {
            group: {
              include: {
                branch: true,
                course: true,
                room: true,
                teacher: true,
              }
            }
          }
        },
      },
    });
  }

  async findAll() {
    return this.prisma.student.findMany({
      include: {
        studentGroups: {
          include: {
            group: {
              include: {
                branch: true,
                course: true,
                room: true,
                teacher: true,
              }
            }
          }
        },
      },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: {
        studentGroups: {
          include: {
            group: {
              include: {
                branch: true,
                course: true,
                room: true,
                teacher: true,
              }
            }
          }
        },
      },
    });
    if (!student) throw new NotFoundException('Talaba topilmadi');
    return student;
  }

  async update(id: number, data: UpdateStudentDto) {
    console.log("UPDATE student:", id, data);
    try {
      const exist = await this.prisma.student.findUnique({ where: { id } });
      if (!exist) throw new NotFoundException('Talaba topilmadi');

      const updated = await this.prisma.student.update({
        where: { id },
        data: {
          ...data,
          birthday: data.birthday ? new Date(data.birthday) : undefined,
        },
      });
      return updated;
    } catch (err) {
      console.error("Update xatolik:", err);
      throw err;
    }
  }

  async remove(id: number) {
    const exist = await this.prisma.student.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Talaba topilmadi');

    return this.prisma.student.delete({ where: { id } });
  }
}
