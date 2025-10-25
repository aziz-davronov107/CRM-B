# 👨‍🎓 STUDENTS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/students`
- **Model Fields**: `id`, `fullname`, `email`, `password`, `phone`, `gender`, `photo`, `birthday`, `status`, `other_details`, `description`, `createdAt`, `updatedAt`

---

## 📋 1. POST /students - Yangi talaba yaratish

**Endpoint:** `POST /students`

**Request Body:**
```json
{
  "fullname": "Davronov Azizbek",
  "email": "azizbek.student@example.com",
  "password": "student123",
  "phone": "+998901234567",
  "gender": "MALE",
  "birthday": "2000-03-20",
  "status": "ACTIVE",
  "description": "Dasturlashni o'rganmoqchi bo'lgan talaba"
}
```

**Response (201 - Success):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "email": "azizbek.student@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "2000-03-20T00:00:00.000Z",
  "status": "ACTIVE",
  "age": 25,
  "other_details": null,
  "description": "Dasturlashni o'rganmoqchi bo'lgan talaba",
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `fullname`: Required, string, min 2 characters
- `email`: Required, valid email, unique
- `password`: Required, string, min 6 characters
- `phone`: Required, string, format: +998XXXXXXXXX
- `gender`: Required, enum: MALE, FEMALE
- `birthday`: Required, valid date, age >= 14
- `status`: Required, enum: ACTIVE, INACTIVE
- `other_details`: Optional, string
- `description`: Optional, string

---

## 📋 2. GET /students - Barcha talabalarni olish

**Endpoint:** `GET /students`

**Query Parameters:**
- `status` (optional): Status bo'yicha filter (ACTIVE, INACTIVE)
- `gender` (optional): Jinsi bo'yicha filter (MALE, FEMALE)
- `age_min` (optional): Minimal yosh
- `age_max` (optional): Maksimal yosh
- `fullname` (optional): Ism bo'yicha qidiruv
- `email` (optional): Email bo'yicha qidiruv
- `has_groups` (optional): Guruhi bor/yo'q filter (true/false)
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (fullname, birthday, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /students` - Barcha talabalar
- `GET /students?status=ACTIVE&gender=MALE` - Aktiv erkak talabalar
- `GET /students?age_min=18&age_max=25` - 18-25 yoshdagi talabalar
- `GET /students?has_groups=true` - Guruhi bor talabalar

**Response (200):**
```json
[
  {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "email": "azizbek.student@example.com",
    "phone": "+998901234567",
    "gender": "MALE",
    "photo": null,
    "birthday": "2000-03-20T00:00:00.000Z",
    "status": "ACTIVE",
    "age": 25,
    "other_details": null,
    "description": "Dasturlashni o'rganmoqchi bo'lgan talaba",
    "studentGroups": [
      {
        "id": 1,
        "group": {
          "id": 1,
          "name": "Frontend-01",
          "status": "ACTIVE",
          "course": {
            "id": 1,
            "name": "Frontend Development"
          }
        }
      }
    ],
    "_count": {
      "studentGroups": 1
    },
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /students/:id - Talabani ID bo'yicha olish

**Endpoint:** `GET /students/:id`

**Path Parameters:**
- `id`: Talaba ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "email": "azizbek.student@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "2000-03-20T00:00:00.000Z",
  "status": "ACTIVE",
  "age": 25,
  "other_details": null,
  "description": "Dasturlashni o'rganmoqchi bo'lgan talaba",
  "studentGroups": [
    {
      "id": 1,
      "group": {
        "id": 1,
        "name": "Frontend-01",
        "status": "ACTIVE",
        "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
        "start_time": "2025-10-24T09:00:00.000Z",
        "course": {
          "id": 1,
          "name": "Frontend Development",
          "price": 1500000,
          "duration_months": 6
        },
        "teacher": {
          "id": 1,
          "fullname": "Davronov Azizbek",
          "phone": "+998901234567"
        },
        "room": {
          "id": 1,
          "name": "A-101",
          "capacity": 25
        },
        "branch": {
          "id": 1,
          "name": "Chilonzor filiali",
          "region": "Toshkent"
        }
      },
      "attendances": [
        {
          "id": 1,
          "date": "2025-10-24T00:00:00.000Z",
          "status": "PRESENT",
          "note": "Vaqtida keldi"
        }
      ]
    }
  ],
  "_count": {
    "studentGroups": 1
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Student not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /students/:id - Talabani yangilash

**Endpoint:** `PATCH /students/:id`

**Path Parameters:**
- `id`: Talaba ID (integer)

**Request Body (Partial Update):**
```json
{
  "fullname": "Davronov Azizbek (Senior Student)",
  "status": "ACTIVE",
  "description": "Faol talaba, dasturlashga qiziqish katta",
  "other_details": "Oldindan HTML/CSS biladi"
}
```

**Response (200):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek (Senior Student)",
  "email": "azizbek.student@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "2000-03-20T00:00:00.000Z",
  "status": "ACTIVE",
  "age": 25,
  "other_details": "Oldindan HTML/CSS biladi",
  "description": "Faol talaba, dasturlashga qiziqish katta",
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `fullname` (optional): String, min 2 characters
- `email` (optional): Valid email, unique
- `password` (optional): String, min 6 characters
- `phone` (optional): String, format: +998XXXXXXXXX
- `gender` (optional): Enum: MALE, FEMALE
- `birthday` (optional): Valid date, age >= 14
- `status` (optional): Enum: ACTIVE, INACTIVE
- `other_details` (optional): String
- `description` (optional): String

---

## 📋 5. DELETE /students/:id - Talabani o'chirish

**Endpoint:** `DELETE /students/:id`

**Path Parameters:**
- `id`: Talaba ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "deleted": true,
  "message": "Student deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete student with active group memberships",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /students/:id/statistics - Talaba statistikasi

**Endpoint:** `GET /students/:id/statistics`

**Path Parameters:**
- `id`: Talaba ID (integer)

**Response (200):**
```json
{
  "student": {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "status": "ACTIVE",
    "age": 25
  },
  "totalGroups": 3,
  "activeGroups": 2,
  "completedGroups": 1,
  "totalCourses": 3,
  "totalInvestment": "4500000.00",
  "averageAttendanceRate": "88.50%",
  "totalClasses": 120,
  "attendedClasses": 106,
  "missedClasses": 14,
  "performanceScore": 87.5,
  "attendanceHistory": [
    {
      "month": "2025-10",
      "totalClasses": 12,
      "attended": 11,
      "rate": "91.67%"
    },
    {
      "month": "2025-09",
      "totalClasses": 16,
      "attended": 14,
      "rate": "87.50%"
    }
  ],
  "courseProgress": [
    {
      "course": "Frontend Development",
      "group": "Frontend-01",
      "status": "ACTIVE",
      "completionRate": "60.00%",
      "attendanceRate": "90.00%"
    },
    {
      "course": "Backend Development",
      "group": "Backend-01",
      "status": "COMPLETED",
      "completionRate": "100.00%",
      "attendanceRate": "85.00%"
    }
  ]
}
```

---

## 📋 7. GET /students/:id/attendance-report - Davomat hisoboti

**Endpoint:** `GET /students/:id/attendance-report`

**Path Parameters:**
- `id`: Talaba ID (integer)

**Query Parameters:**
- `group_id` (optional): Guruh ID bo'yicha filter
- `start_date` (optional): Boshlanish sanasi (YYYY-MM-DD)
- `end_date` (optional): Tugash sanasi (YYYY-MM-DD)

**Response (200):**
```json
{
  "student": {
    "id": 1,
    "fullname": "Davronov Azizbek"
  },
  "period": {
    "start_date": "2025-10-01",
    "end_date": "2025-10-24"
  },
  "summary": {
    "totalDays": 24,
    "presentDays": 20,
    "absentDays": 2,
    "lateDays": 2,
    "excusedDays": 0,
    "attendanceRate": "83.33%"
  },
  "dailyAttendance": [
    {
      "date": "2025-10-24",
      "status": "PRESENT",
      "group": "Frontend-01",
      "note": "Vaqtida keldi"
    },
    {
      "date": "2025-10-23",
      "status": "LATE",
      "group": "Frontend-01", 
      "note": "15 daqiqa kech keldi"
    },
    {
      "date": "2025-10-22",
      "status": "ABSENT",
      "group": "Frontend-01",
      "note": "Sababsiz kelmadi"
    }
  ]
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Barcha talabalarni olish
const getStudents = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/students?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching students:', error);
    throw error;
  }
};

// 2. Yangi talaba yaratish
const createStudent = async (studentData) => {
  try {
    const response = await axios.post(`${API_BASE}/students`, studentData);
    return response.data;
  } catch (error) {
    console.error('Error creating student:', error);
    throw error;
  }
};

// 3. Talabani ID bo'yicha olish
const getStudentById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/students/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student:', error);
    throw error;
  }
};

// 4. Talabani yangilash
const updateStudent = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/students/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating student:', error);
    throw error;
  }
};

// 5. Talabani o'chirish
const deleteStudent = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/students/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting student:', error);
    throw error;
  }
};

// 6. Talaba statistikasini olish
const getStudentStatistics = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/students/${id}/statistics`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student statistics:', error);
    throw error;
  }
};

// 7. Davomat hisobotini olish
const getAttendanceReport = async (id, groupId = null, startDate = null, endDate = null) => {
  try {
    let url = `${API_BASE}/students/${id}/attendance-report?`;
    const params = [];
    
    if (groupId) params.push(`group_id=${groupId}`);
    if (startDate) params.push(`start_date=${startDate}`);
    if (endDate) params.push(`end_date=${endDate}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching attendance report:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useStudents = (filters = {}) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/students?${params}`);
      setStudents(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createStudent = async (studentData) => {
    try {
      const response = await axios.post('http://localhost:5000/students', studentData);
      await fetchStudents(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateStudent = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/students/${id}`, updateData);
      await fetchStudents(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/students/${id}`);
      await fetchStudents(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [JSON.stringify(filters)]);

  return {
    students,
    loading,
    error,
    refetch: fetchStudents,
    createStudent,
    updateStudent,
    deleteStudent
  };
};

// Student statistics hook
const useStudentStatistics = (studentId) => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStatistics = async () => {
    if (!studentId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/students/${studentId}/statistics`);
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, [studentId]);

  return { statistics, loading, refetch: fetchStatistics };
};
```

---

## 🛡️ Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": [
    "fullname must be at least 2 characters",
    "email must be a valid email",
    "birthday must be a valid date"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Student not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Student with this email already exists",
  "error": "Conflict"
}
```

---

## 🎯 STUDENTS API Xususiyatlar

### ✅ Relationships
- **StudentGroups**: Talaba bir nechta guruhda bo'lishi mumkin
- **Attendances**: StudentGroups orqali davomat yozuvlari
- **Groups**: StudentGroups orqali guruhlarga bog'langan
- **Courses**: Groups orqali kurslarga bog'langan

### ✅ Business Rules
- Email unique bo'lishi kerak
- Yoshi kamida 14 bo'lishi kerak
- Phone format: +998XXXXXXXXX
- Gender enum: MALE, FEMALE
- Status enum: ACTIVE, INACTIVE
- Aktiv guruh a'zoligi bo'lgan talabani o'chirib bo'lmaydi

### ✅ Features
- Multiple filtering options
- Age calculation automatic
- Group membership tracking
- Attendance reporting
- Statistics endpoint
- Performance tracking
- Course progress monitoring

**Swagger Documentation**: http://localhost:5000/api/docs#/students

Bu to'liq STUDENTS API dokumentatsiya! 👨‍🎓✨