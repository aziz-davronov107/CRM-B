# 📚 Education Management System - API Documentation Index

## 🎯 Overview
Bu papkada Education Management System loyihasining barcha API endpointlari uchun to'liq dokumentatsiya mavjud. Har bir table (jadval) uchun alohida fayl yaratilgan.

---

## 📂 API Documentation Files

### 1. 🏢 [CENTERS_API.md](./CENTERS_API.md)
**O'quv markazlari boshqaruvi**
- POST /centers - Yangi markaz yaratish
- GET /centers - Barcha markazlarni olish
- GET /centers/:id - Markazni ID bo'yicha olish
- PATCH /centers/:id - Markazni yangilash
- DELETE /centers/:id - Markazni o'chirish
- **Relationships**: Branches → Rooms, Courses, Teachers, Groups

---

### 2. 🏪 [BRANCHES_API.md](./BRANCHES_API.md)
**Filiallar boshqaruvi**
- POST /branches - Yangi filial yaratish
- GET /branches - Barcha filiallarni olish
- GET /branches/:id - Filialni ID bo'yicha olish
- PATCH /branches/:id - Filialni yangilash
- DELETE /branches/:id - Filialni o'chirish
- **Relationships**: Center → Rooms, Courses, Teachers, Groups
- **Status**: ACTIVE, INACTIVE

---

### 3. 🏠 [ROOMS_API.md](./ROOMS_API.md)
**Xonalar boshqaruvi**
- POST /rooms - Yangi xona yaratish
- GET /rooms - Barcha xonalarni olish
- GET /rooms/:id - Xonani ID bo'yicha olish
- PATCH /rooms/:id - Xonani yangilash
- DELETE /rooms/:id - Xonani o'chirish
- GET /rooms/availability/:id - Xona bandligi tekshirish
- **Relationships**: Branch → Groups
- **Features**: Capacity management, Availability checking

---

### 4. 📚 [COURSE_CATEGORIES_API.md](./COURSE_CATEGORIES_API.md)
**Kurs kategoriyalari boshqaruvi**
- POST /course-categories - Yangi kategoriya yaratish
- GET /course-categories - Barcha kategoriyalarni olish
- GET /course-categories/:id - Kategoriyani ID bo'yicha olish
- PUT /course-categories/:id - Kategoriyani yangilash
- DELETE /course-categories/:id - Kategoriyani o'chirish
- GET /course-categories/:id/statistics - Kategoriya statistikasi
- **Relationships**: Branch → Courses

---

### 5. 📖 [COURSES_API.md](./COURSES_API.md)
**Kurslar boshqaruvi**
- POST /courses - Yangi kurs yaratish
- GET /courses - Barcha kurslarni olish
- GET /courses/:id - Kursni ID bo'yicha olish
- PUT /courses/:id - Kursni yangilash
- DELETE /courses/:id - Kursni o'chirish
- GET /courses/:id/statistics - Kurs statistikasi
- **Relationships**: Branch, Category → Groups
- **Features**: Price management, Duration tracking, Status control

---

### 6. 👨‍🏫 [TEACHERS_API.md](./TEACHERS_API.md)
**O'qituvchilar boshqaruvi**
- POST /teachers - Yangi o'qituvchi yaratish
- GET /teachers - Barcha o'qituvchilarni olish
- GET /teachers/:id - O'qituvchini ID bo'yicha olish
- PATCH /teachers/:id - O'qituvchini yangilash
- DELETE /teachers/:id - O'qituvchini o'chirish
- GET /teachers/:id/statistics - O'qituvchi statistikasi
- POST /teachers/:id/add-coin - Coin qo'shish
- **Relationships**: Branch → Groups
- **Features**: Coin system, Performance tracking, Gender: MALE/FEMALE

---

### 7. 👨‍🎓 [STUDENTS_API.md](./STUDENTS_API.md)
**Talabalar boshqaruvi**
- POST /students - Yangi talaba yaratish
- GET /students - Barcha talabalarni olish
- GET /students/:id - Talabani ID bo'yicha olish
- PATCH /students/:id - Talabani yangilash
- DELETE /students/:id - Talabani o'chirish
- GET /students/:id/statistics - Talaba statistikasi
- GET /students/:id/attendance-report - Davomat hisoboti
- **Relationships**: StudentGroups → Groups, Attendances
- **Features**: Age calculation, Performance tracking, Gender: MALE/FEMALE

---

### 8. 👥 [GROUPS_API.md](./GROUPS_API.md)
**Guruhlar boshqaruvi**
- POST /groups - Yangi guruh yaratish
- GET /groups - Barcha guruhlarni olish
- GET /groups/:id - Guruhni ID bo'yicha olish
- PATCH /groups/:id - Guruhni yangilash
- DELETE /groups/:id - Guruhni o'chirish
- GET /groups/:id/schedule - Guruh jadvali
- GET /groups/:id/statistics - Guruh statistikasi
- **Relationships**: Branch, Course, Room, Teacher → StudentGroups
- **Features**: Schedule management, Days array, Status control
- **Status**: ACTIVE, INACTIVE, COMPLETED, CANCELLED

---

### 9. 🔗 [STUDENT_GROUPS_API.md](./STUDENT_GROUPS_API.md)
**Talaba-Guruh bog'lanishlari**
- POST /student-groups - Talabani guruhga qo'shish
- GET /student-groups - Barcha bog'lanishlarni olish
- GET /student-groups/:id - Bog'lanishni ID bo'yicha olish
- PATCH /student-groups/:id - Bog'lanishni yangilash
- DELETE /student-groups/:id - Talabani guruhdan chiqarish
- GET /student-groups/group/:groupId/students - Guruh talabalari
- GET /student-groups/student/:studentId/groups - Talaba guruhlari
- POST /student-groups/bulk-enroll - Ko'p talabani qo'shish
- **Relationships**: Student ↔ Group → Attendances
- **Features**: Bulk enrollment, Capacity management

---

### 10. 📅 [ATTENDANCES_API.md](./ATTENDANCES_API.md)
**Davomat tizimi**
- POST /attendances - Yangi davomat yaratish
- GET /attendances - Barcha davomat yozuvlarini olish
- GET /attendances/:id - Davomat yozuvini ID bo'yicha olish
- PATCH /attendances/:id - Davomat yozuvini yangilash
- DELETE /attendances/:id - Davomat yozuvini o'chirish
- GET /attendances/stats/:studentGroupId - Davomat statistikasi
- POST /attendances/bulk-create - Ko'p davomat yaratish
- GET /attendances/group/:groupId/daily - Guruh kunlik davomati
- GET /attendances/reports/monthly - Oylik hisobot
- **Relationships**: StudentGroup → Student, Group
- **Status**: PRESENT, ABSENT, LATE, EXCUSED
- **Features**: Bulk operations, Statistical reports, Monthly reports

---

## 🔧 Common Features (Barcha API larda)

### ✅ Standard CRUD Operations
- **CREATE** (POST) - Yangi yozuv yaratish
- **READ** (GET) - Yozuvlarni o'qish
- **UPDATE** (PUT/PATCH) - Yozuvni yangilash
- **DELETE** (DELETE) - Yozuvni o'chirish

### ✅ Filtering & Search
- Multiple field filtering
- Date range filtering
- Status-based filtering
- Name/text search
- Relationship-based filtering

### ✅ Pagination & Sorting
- Page-based pagination (page, limit)
- Multiple field sorting (sortBy, sortOrder)
- Default limits and ordering

### ✅ Validation & Error Handling
- Input validation
- Business rule validation
- Detailed error messages
- HTTP status codes

### ✅ Frontend Integration
- JavaScript/Axios examples
- React Hooks examples
- Error handling patterns
- Loading states

---

## 🛡️ Authentication & Security
**Note**: Hozircha authentication mavjud emas, lekin kelajakda qo'shiladi:
- JWT token authentication
- Role-based access control
- Rate limiting
- Input sanitization

---

## 📊 Database Schema Overview

```
Center (1) → (N) Branch (1) → (N) Room
                ↓
           CourseCategory (1) → (N) Course
                ↓                   ↓
            Teacher (1) → (N) Group (N) ← (1) Room
                            ↓
                      StudentGroup (N) ← (1) Student
                            ↓
                       Attendance
```

---

## 🚀 Quick Start

1. **Server ishga tushirish**:
   ```bash
   npm run start:dev
   ```

2. **Base URL**: `http://localhost:5000`

3. **Swagger Documentation**: `http://localhost:5000/api/docs`

4. **Auto-seed data**: Server ishga tushganda avtomatik 5 ta center va 4 ta branch yaratiladi

---

## 📱 Frontend Integration Examples

### React Component misoli:
```javascript
import { useCenters } from './hooks/useCenters';

const CentersList = () => {
  const { centers, loading, createCenter } = useCenters();

  const handleCreate = async () => {
    await createCenter({
      name: "Yangi Markaz",
      region: "Toshkent",
      address: "Manzil",
      phone: "+998901234567",
      email: "email@example.com"
    });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {centers.map(center => (
        <div key={center.id}>{center.name}</div>
      ))}
      <button onClick={handleCreate}>Yangi markaz</button>
    </div>
  );
};
```

---

## 🎯 Summary

**Total APIs**: 10 ta table uchun to'liq CRUD
**Total Endpoints**: 50+ endpoint
**Documentation**: 10 ta alohida fayl
**Features**: Filtering, Pagination, Statistics, Bulk operations
**Frontend**: React hooks va Axios examples
**Database**: PostgreSQL + Prisma ORM

Barcha API lar ishlab chiqish uchun tayyor va to'liq dokumentatsiya bilan ta'minlangan! 🚀