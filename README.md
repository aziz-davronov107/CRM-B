# 🎓 Education Management System

Ta'lim markazlari uchun to'liq boshqaruv tizimi - NestJS, Prisma, PostgreSQL asosida qurilgan.

## 🚀 Loyihani ishga tushirish

### 1. Dependencies o'rnatish
```bash
npm install
```

### 2. Environment o'rnatish
`.env` faylini yarating va database URL ni qo'shing:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/imtihon_db?schema=public"
```

### 3. Database yaratish va migration qilish
```bash
# Database yaratish va schemani sync qilish
npx prisma db push

# Default ma'lumotlarni yuklash (avtomatik 5 ta center va 4 ta branch)
npm run seed
```

### 4. Serverni ishga tushirish
```bash
# Development mode (tavsiya etiladi)
npm run start:dev

# Production mode
npm run start:prod
```

## 📚 API Documentation

Server ishga tushgandan keyin:
- **Server URL**: http://localhost:5000
- **Swagger Documentation**: http://localhost:5000/api/docs
- **API Documentation**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🗂️ Database Structure

```
Centers (Markazlar)
├── Branches (Filiallar)
│   ├── Rooms (Xonalar)
│   ├── CourseCategories (Kurs kategoriyalari)
│   ├── Courses (Kurslar)
│   ├── Teachers (O'qituvchilar)
│   └── Groups (Guruhlar)
│
Students (Talabalar)
├── StudentGroups (Talaba-guruh bog'lanishlari)
└── Attendances (Davomat)
```

## 🛠️ Development Scripts

```bash
# Server
npm run start:dev          # Development server (watch mode)
npm run start:prod         # Production server
npm run build             # Build qilish

# Database
npm run seed              # Default ma'lumotlarni yuklash
npm run db:seed           # Prisma seed
npm run db:reset          # Database reset (barcha ma'lumotlar o'chadi!)

# Code Quality
npm run lint              # ESLint
npm run format            # Prettier
npm test                  # Unit tests
```

## 📊 Default Ma'lumotlar (Seed)

`npm run seed` qilganda avtomatik quyidagi ma'lumotlar yuklanadi:

### 🏢 Centers (5 ta):
1. **IT Education Center Toshkent** - Chilonzor
2. **Digital Academy Samarqand** - Registon
3. **Tech School Namangan** - Mustaqillik
4. **Code Institute Farg'ona** - Al-Xorazmiy
5. **Programming Hub Andijon** - Bobur

### 🏪 Branches (4 ta):
1. **Chilonzor filiali** (Toshkent)
2. **Yunusobod filiali** (Toshkent)
3. **Markaziy filial** (Samarqand)
4. **Asosiy filial** (Namangan)

## 🔧 API Endpoints

### Core Endpoints
- `GET/POST/PATCH/DELETE /centers` - Markazlar
- `GET/POST/PATCH/DELETE /branches` - Filiallar
- `GET/POST/PATCH/DELETE /rooms` - Xonalar
- `GET/POST/PUT/DELETE /course-categories` - Kurs kategoriyalari
- `GET/POST/PUT/DELETE /courses` - Kurslar

### User Management
- `GET/POST/PATCH/DELETE /teachers` - O'qituvchilar
- `GET/POST/PATCH/DELETE /students` - Talabalar
- `GET/POST/PATCH/DELETE /groups` - Guruhlar
- `GET/POST/PATCH/DELETE /student-groups` - Talaba-guruh bog'lanishlari

### Attendance System
- `GET/POST/PATCH/DELETE /attendances` - Davomat
- `GET /attendances/stats/:studentGroupId` - Davomat statistikasi
- `GET /attendances?studentGroupId=1` - Talaba guruh davomati
- `GET /attendances?date=2025-10-24` - Kun bo'yicha davomat

## 🗄️ Database Management

```bash
# Database ko'rish (GUI)
npx prisma studio

# Schema o'zgartirish
npx prisma db push

# Migration yaratish
npx prisma migrate dev --name migration_name

# Prisma client yangilash
npx prisma generate
```

## 📋 Frontend Integration

### Axios misollar:
```javascript
// Barcha markazlarni olish
const centers = await axios.get('http://localhost:5000/centers');

// Yangi talaba yaratish
const student = await axios.post('http://localhost:5000/students', {
  fullname: 'Davronov Azizbek',
  email: 'azizbek@example.com',
  password: 'password123',
  phone: '+998901234567',
  gender: 'MALE'
});

// Davomat yaratish
const attendance = await axios.post('http://localhost:5000/attendances', {
  student_group_id: 1,
  date: '2025-10-24',
  status: 'PRESENT'
});
```

## 🎯 Features

- ✅ **Centers & Branches** - Markazlar va filiallar boshqaruvi
- ✅ **Course Management** - Kurslar va kategoriyalar
- ✅ **User Management** - Talabalar va o'qituvchilar
- ✅ **Group System** - Guruhlar va guruh tarkibi
- ✅ **Attendance System** - To'liq davomat tizimi
- ✅ **Statistics** - Davomat statistikasi
- ✅ **Auto Seed** - Avtomatik default ma'lumotlar
- ✅ **Swagger Docs** - To'liq API dokumentatsiyasi
- ✅ **Type Safety** - TypeScript va Prisma validation

## 🚀 Quick Start

```bash
# Clone va setup
git clone <repo-url>
cd imtihon-becand
npm install

# Database setup
npx prisma db push
npm run seed

# Server run
npm run start:dev
```

**Server**: http://localhost:5000  
**Docs**: http://localhost:5000/api/docs