import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { BranchStatus } from '@prisma/client';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    await this.checkAndSeed();
  }

  private async checkAndSeed() {
    try {
      console.log('🔍 Checking if seeding is needed...');
      
      const centerCount = await this.prisma.center.count();
      
      if (centerCount === 0) {
        console.log('🌱 No data found, starting auto-seeding...');
        await this.seedCenters();
        await this.seedBranches();
        console.log('✨ Auto-seeding completed successfully!');
      } else {
        console.log(`✅ Database already has ${centerCount} centers. Auto-seeding skipped.`);
      }
    } catch (error) {
      console.error('❌ Error during auto-seed check:', error);
    }
  }

  private async seedCenters() {
    console.log('🏢 Seeding Centers...');

    const centers = [
      {
        name: 'IT Education Center Toshkent',
        region: 'Toshkent',
        address: 'Chilonzor tumani, Bunyodkor ko\'chasi 12-uy',
        phone: '+998901234567',
        email: 'toshkent@itcenter.uz',
      },
      {
        name: 'Digital Academy Samarqand',
        region: 'Samarqand',
        address: 'Samarqand shahri, Registon ko\'chasi 25-uy',
        phone: '+998902345678',
        email: 'samarqand@digitalacademy.uz',
      },
      {
        name: 'Tech School Namangan',
        region: 'Namangan',
        address: 'Namangan shahri, Mustaqillik ko\'chasi 18-uy',
        phone: '+998903456789',
        email: 'namangan@techschool.uz',
      },
      {
        name: 'Code Institute Farg\'ona',
        region: 'Farg\'ona',
        address: 'Farg\'ona shahri, Al-Xorazmiy ko\'chasi 30-uy',
        phone: '+998904567890',
        email: 'fargona@codeinstitute.uz',
      },
      {
        name: 'Programming Hub Andijon',
        region: 'Andijon',
        address: 'Andijon shahri, Bobur ko\'chasi 15-uy',
        phone: '+998905678901',
        email: 'andijon@programminghub.uz',
      },
    ];

    for (const centerData of centers) {
      const center = await this.prisma.center.create({
        data: centerData,
      });
      console.log(`✅ Created center: ${center.name}`);
    }

    console.log('✅ Centers seeding completed!');
  }

  private async seedBranches() {
    console.log('🏪 Seeding Branches...');

    const centers = await this.prisma.center.findMany();
    
    if (centers.length === 0) {
      console.log('⚠️  No centers found, skipping branches seeding');
      return;
    }

    const branches = [
      {
        name: 'Chilonzor filiali',
        region: 'Toshkent',
        district: 'Chilonzor',
        address: 'Chilonzor tumani, 9-kvartal',
        phone: '+998901234567',
        status: BranchStatus.ACTIVE,
        center_id: centers[0]?.id,
      },
      {
        name: 'Yunusobod filiali',
        region: 'Toshkent',
        district: 'Yunusobod',
        address: 'Yunusobod tumani, Amir Temur ko\'chasi',
        phone: '+998901234568',
        status: BranchStatus.ACTIVE,
        center_id: centers[0]?.id,
      },
      {
        name: 'Markaziy filial',
        region: 'Samarqand',
        district: 'Samarqand shahri',
        address: 'Registon maydoni yaqinida',
        phone: '+998902345678',
        status: BranchStatus.ACTIVE,
        center_id: centers[1]?.id,
      },
      {
        name: 'Asosiy filial',
        region: 'Namangan',
        district: 'Namangan shahri',
        address: 'Mustaqillik ko\'chasi, markaziy',
        phone: '+998903456789',
        status: BranchStatus.ACTIVE,
        center_id: centers[2]?.id,
      },
    ];

    for (const branchData of branches) {
      if (!branchData.center_id) continue;
      
      const branch = await this.prisma.branch.create({
        data: branchData,
      });
      console.log(`✅ Created branch: ${branch.name}`);
    }

    console.log('✅ Branches seeding completed!');
  }
}