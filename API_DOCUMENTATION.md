# 🎓 Education Management System - Complete API Documentation

## 🚀 Server Information
- **Base URL**: `http://localhost:5000`
- **Swagger Documentation**: `http://localhost:5000/api/docs`
- **Database**: PostgreSQL `imtihon_db`

---

## 🏢 1. CENTERS API

### POST /centers - Yangi markaz yaratish
**Request Body:**
```json
{
  "name": "IT Education Center",
  "region": "Toshkent",
  "address": "Chilonzor tumani, Bunyodkor ko'chasi",
  "phone": "+998901234567",
  "email": "info@itcenter.uz"
}
```

**Response (201):**
```json
{
  "id": 1,
  "name": "IT Education Center",
  "region": "Toshkent",
  "address": "Chilonzor tumani, Bunyodkor ko'chasi",
  "phone": "+998901234567",
  "email": "info@itcenter.uz",
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /centers - Barcha markazlarni olish
**Response (200):**
```json
[
  {
    "id": 1,
    "name": "IT Education Center",
    "region": "Toshkent",
    "address": "Chilonzor tumani, Bunyodkor ko'chasi",
    "phone": "+998901234567",
    "email": "info@itcenter.uz",
    "branches": [],
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

### GET /centers/:id - Markazni ID bo'yicha olish
**Response (200):**
```json
{
  "id": 1,
  "name": "IT Education Center",
  "region": "Toshkent",
  "address": "Chilonzor tumani, Bunyodkor ko'chasi",
  "phone": "+998901234567",
  "email": "info@itcenter.uz",
  "branches": [
    {
      "id": 1,
      "name": "Chilonzor filiali",
      "region": "Toshkent"
    }
  ],
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### PATCH /centers/:id - Markazni yangilash
**Request Body:**
```json
{
  "name": "Updated IT Center",
  "phone": "+998909876543"
}
```

### DELETE /centers/:id - Markazni o'chirish
**Response (200):**
```json
{
  "id": 1,
  "name": "IT Education Center",
  "deleted": true
}
```

---

## 🏪 2. BRANCHES API

### POST /branches - Yangi filial yaratish
**Request Body:**
```json
{
  "name": "Chilonzor filiali",
  "region": "Toshkent",
  "district": "Chilonzor",
  "address": "Chilonzor 9-kvartal",
  "phone": "+998901234567",
  "status": "ACTIVE",
  "center_id": 1
}
```

**Response (201):**
```json
{
  "id": 1,
  "name": "Chilonzor filiali",
  "region": "Toshkent",
  "district": "Chilonzor",
  "address": "Chilonzor 9-kvartal",
  "phone": "+998901234567",
  "status": "ACTIVE",
  "center_id": 1,
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /branches - Barcha filiallarni olish
### GET /branches/:id - Filialni ID bo'yicha olish
### PATCH /branches/:id - Filialni yangilash
### DELETE /branches/:id - Filialni o'chirish

**Status Enum:** `ACTIVE`, `INACTIVE`

---

## 🏠 3. ROOMS API

### POST /rooms - Yangi xona yaratish
**Request Body:**
```json
{
  "branch_id": 1,
  "name": "A-101",
  "capacity": 25
}
```

**Response (201):**
```json
{
  "id": 1,
  "branch_id": 1,
  "name": "A-101",
  "capacity": 25,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /rooms - Barcha xonalarni olish
### GET /rooms/:id - Xonani ID bo'yicha olish  
### PATCH /rooms/:id - Xonani yangilash
### DELETE /rooms/:id - Xonani o'chirish

---

## 📚 4. COURSE CATEGORIES API

### POST /course-categories - Yangi kurs kategoriyasi yaratish
**Request Body:**
```json
{
  "name": "Dasturlash",
  "branch_id": 1
}
```

**Response (201):**
```json
{
  "id": 1,
  "name": "Dasturlash",
  "branch_id": 1,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /course-categories - Barcha kategoriyalarni olish
### GET /course-categories/:id - Kategoriyani ID bo'yicha olish
### PUT /course-categories/:id - Kategoriyani yangilash
### DELETE /course-categories/:id - Kategoriyani o'chirish

---

## 📖 5. COURSES API

### POST /courses - Yangi kurs yaratish
**Request Body:**
```json
{
  "branch_id": 1,
  "category_id": 1,
  "name": "Frontend Development",
  "status": "ACTIVE",
  "price": 1500000,
  "duration_hours": 144,
  "duration_months": 6,
  "description": "HTML, CSS, JavaScript, React dasturlashni o'rganish"
}
```

**Response (201):**
```json
{
  "id": 1,
  "branch_id": 1,
  "category_id": 1,
  "name": "Frontend Development",
  "status": "ACTIVE",
  "price": 1500000,
  "duration_hours": 144,
  "duration_months": 6,
  "description": "HTML, CSS, JavaScript, React dasturlashni o'rganish",
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "category": {
    "id": 1,
    "name": "Dasturlash"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /courses - Barcha kurslarni olish
### GET /courses/:id - Kursni ID bo'yicha olish
### PUT /courses/:id - Kursni yangilash
### DELETE /courses/:id - Kursni o'chirish

---

## 👨‍🏫 6. TEACHERS API

### POST /teachers - Yangi o'qituvchi yaratish
**Request Body:**
```json
{
  "fullname": "Davronov Azizbek",
  "email": "azizbek.davronov@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "birthday": "1990-05-15",
  "password": "teacher123",
  "branch_id": 1,
  "coin": 100,
  "status": "ACTIVE",
  "description": "Frontend va Backend dasturlash bo'yicha tajribali o'qituvchi"
}
```

**Response (201):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "email": "azizbek.davronov@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "1990-05-15T00:00:00.000Z",
  "branch_id": 1,
  "coin": 100,
  "status": "ACTIVE",
  "description": "Frontend va Backend dasturlash bo'yicha tajribali o'qituvchi",
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /teachers - Barcha o'qituvchilarni olish
### GET /teachers/:id - O'qituvchini ID bo'yicha olish
### PATCH /teachers/:id - O'qituvchini yangilash
### DELETE /teachers/:id - O'qituvchini o'chirish

**Gender Enum:** `MALE`, `FEMALE`

---

## 👨‍🎓 7. STUDENTS API

### POST /students - Yangi talaba yaratish
**Request Body:**
```json
{
  "fullname": "Davronov Azizbek",
  "email": "azizbek.davronov@example.com",
  "password": "student123",
  "phone": "+998901234567",
  "gender": "MALE",
  "birthday": "2000-03-20",
  "status": "ACTIVE",
  "description": "Dasturlashni o'rganmoqchi bo'lgan talaba"
}
```

**Response (201):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "email": "azizbek.davronov@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "2000-03-20T00:00:00.000Z",
  "status": "ACTIVE",
  "other_details": null,
  "description": "Dasturlashni o'rganmoqchi bo'lgan talaba",
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /students - Barcha talabalarni olish
### GET /students/:id - Talabani ID bo'yicha olish
### PATCH /students/:id - Talabani yangilash
### DELETE /students/:id - Talabani o'chirish

---

## 👥 8. GROUPS API

### POST /groups - Yangi guruh yaratish
**Request Body:**
```json
{
  "name": "Frontend-01",
  "course_id": 1,
  "room_id": 1,
  "teacher_id": 1,
  "status": "ACTIVE",
  "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
  "start_time": "2025-10-24T09:00:00.000Z",
  "start_date": "2025-11-01T00:00:00.000Z",
  "end_date": "2026-05-01T00:00:00.000Z",
  "branch_id": 1
}
```

**Response (201):**
```json
{
  "id": 1,
  "name": "Frontend-01",
  "course_id": 1,
  "room_id": 1,
  "teacher_id": 1,
  "status": "ACTIVE",
  "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
  "start_time": "2025-10-24T09:00:00.000Z",
  "start_date": "2025-11-01T00:00:00.000Z",
  "end_date": "2026-05-01T00:00:00.000Z",
  "branch_id": 1,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "course": {
    "id": 1,
    "name": "Frontend Development"
  },
  "room": {
    "id": 1,
    "name": "A-101"
  },
  "teacher": {
    "id": 1,
    "fullname": "Davronov Azizbek"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /groups - Barcha guruhlarni olish
### GET /groups/:id - Guruhni ID bo'yicha olish
### PATCH /groups/:id - Guruhni yangilash
### DELETE /groups/:id - Guruhni o'chirish

---

## 🔗 9. STUDENT-GROUPS API (Talaba-Guruh bog'lanishlari)

### POST /student-groups - Talabani guruhga qo'shish
**Request Body:**
```json
{
  "group_id": 1,
  "student_id": 1
}
```

**Response (201):**
```json
{
  "id": 1,
  "group_id": 1,
  "student_id": 1,
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "course": {
      "id": 1,
      "name": "Frontend Development"
    }
  },
  "student": {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "email": "azizbek.davronov@example.com"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /student-groups - Barcha talaba-guruh bog'lanishlarini olish
### GET /student-groups/:id - Bog'lanishni ID bo'yicha olish
### PATCH /student-groups/:id - Bog'lanishni yangilash
### DELETE /student-groups/:id - Talabani guruhdan chiqarish

---

## 📅 10. ATTENDANCES API (Davomat)

### POST /attendances - Yangi davomat yaratish
**Request Body:**
```json
{
  "student_group_id": 1,
  "date": "2025-10-24",
  "status": "PRESENT",
  "note": "Vaqtida keldi"
}
```

**Response (201):**
```json
{
  "id": 1,
  "student_group_id": 1,
  "date": "2025-10-24T00:00:00.000Z",
  "status": "PRESENT",
  "note": "Vaqtida keldi",
  "studentGroup": {
    "id": 1,
    "student": {
      "id": 1,
      "fullname": "Davronov Azizbek",
      "email": "azizbek.davronov@example.com"
    },
    "group": {
      "id": 1,
      "name": "Frontend-01",
      "course": {
        "id": 1,
        "name": "Frontend Development"
      }
    }
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

### GET /attendances - Barcha davomat yozuvlarini olish
**Query Parameters:**
- `studentGroupId` (optional): Talaba-guruh ID bo'yicha filter
- `date` (optional): Kun bo'yicha filter (YYYY-MM-DD format)

**Examples:**
- `GET /attendances` - Barcha davomat yozuvlari
- `GET /attendances?studentGroupId=1` - Bitta talaba-guruh davomati
- `GET /attendances?date=2025-10-24` - Bitta kun davomati

### GET /attendances/stats/:studentGroupId - Davomat statistikasi
**Response (200):**
```json
{
  "total": 30,
  "present": 25,
  "absent": 3,
  "late": 2,
  "excused": 0,
  "attendanceRate": "90.00"
}
```

### GET /attendances/:id - Davomat yozuvini ID bo'yicha olish
### PATCH /attendances/:id - Davomat yozuvini yangilash
### DELETE /attendances/:id - Davomat yozuvini o'chirish

**Attendance Status Enum:** 
- `PRESENT` - Keldi
- `ABSENT` - Kelmadi  
- `LATE` - Kech keldi
- `EXCUSED` - Sababli kelmadi

---

## 🛡️ Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["name should not be empty"],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```

---

## 🔄 Common Patterns

### Pagination (barcha GET endpointlarda)
**Query Parameters:**
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)

**Example:** `GET /students?page=2&limit=20`

### Filtering (barcha GET endpointlarda)
- Status bo'yicha: `GET /students?status=ACTIVE`
- Region bo'yicha: `GET /branches?region=Toshkent`
- Gender bo'yicha: `GET /students?gender=MALE`

### Sorting (barcha GET endpointlarda)
**Query Parameters:**
- `sortBy` (optional): Qaysi field bo'yicha sort qilish
- `sortOrder` (optional): `asc` yoki `desc`

**Example:** `GET /students?sortBy=createdAt&sortOrder=desc`

---

## 📱 Frontend Integration Examples

### JavaScript/Axios misollar:

```javascript
// Talaba yaratish
const createStudent = async () => {
  const response = await axios.post('http://localhost:5000/students', {
    fullname: 'Davronov Azizbek',
    email: 'azizbek.davronov@example.com',
    password: 'student123',
    phone: '+998901234567',
    gender: 'MALE',
    birthday: '2000-03-20',
    status: 'ACTIVE',
    description: 'Dasturlashni o'rganmoqchi bo'lgan talaba'
  });
  console.log(response.data);
};

// Barcha talabalarni olish
const getStudents = async () => {
  const response = await axios.get('http://localhost:5000/students');
  console.log(response.data);
};

// Davomat yaratish
const createAttendance = async () => {
  const response = await axios.post('http://localhost:5000/attendances', {
    student_group_id: 1,
    date: '2025-10-24',
    status: 'PRESENT',
    note: 'Vaqtida keldi'
  });
  console.log(response.data);
};

// Davomat statistikasini olish
const getAttendanceStats = async (studentGroupId) => {
  const response = await axios.get(`http://localhost:5000/attendances/stats/${studentGroupId}`);
  console.log(response.data);
};
```

### React Hook misoli:

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return { students, loading, refetch: fetchStudents };
};
```

---

## 🎯 Summary

**Base URL:** `http://localhost:5000`  
**Swagger Docs:** `http://localhost:5000/api/docs`

**Available Endpoints:**
1. **Centers**: `/centers` - Markazlar boshqaruvi
2. **Branches**: `/branches` - Filiallar boshqaruvi  
3. **Rooms**: `/rooms` - Xonalar boshqaruvi
4. **Course Categories**: `/course-categories` - Kurs kategoriyalari
5. **Courses**: `/courses` - Kurslar boshqaruvi
6. **Teachers**: `/teachers` - O'qituvchilar boshqaruvi
7. **Students**: `/students` - Talabalar boshqaruvi
8. **Groups**: `/groups` - Guruhlar boshqaruvi
9. **Student Groups**: `/student-groups` - Talaba-guruh bog'lanishlari
10. **Attendances**: `/attendances` - Davomat tizimi

Barcha endpointlar to'liq CRUD operatsiyalarini qo'llab-quvvatlaydi va Swagger documentation orqali test qilish mumkin! 🚀