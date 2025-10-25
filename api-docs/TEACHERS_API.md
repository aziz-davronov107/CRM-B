# 👨‍🏫 TEACHERS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/teachers`
- **Model Fields**: `id`, `fullname`, `email`, `phone`, `gender`, `photo`, `birthday`, `password`, `branch_id`, `coin`, `status`, `description`, `createdAt`, `updatedAt`

---

## 📋 1. POST /teachers - Yangi o'qituvchi yaratish

**Endpoint:** `POST /teachers`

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

**Response (201 - Success):**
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
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "center": {
      "id": 1,
      "name": "IT Education Center"
    }
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `fullname`: Required, string, min 2 characters
- `email`: Required, valid email, unique
- `phone`: Required, string, format: +998XXXXXXXXX
- `gender`: Required, enum: MALE, FEMALE
- `birthday`: Required, valid date, age >= 18
- `password`: Required, string, min 6 characters
- `branch_id`: Required, integer, must exist in database
- `coin`: Optional, integer, default: 0
- `status`: Required, enum: ACTIVE, INACTIVE
- `description`: Optional, string

---

## 📋 2. GET /teachers - Barcha o'qituvchilarni olish

**Endpoint:** `GET /teachers`

**Query Parameters:**
- `branch_id` (optional): Filial ID bo'yicha filter
- `status` (optional): Status bo'yicha filter (ACTIVE, INACTIVE)
- `gender` (optional): Jinsi bo'yicha filter (MALE, FEMALE)
- `coin_min` (optional): Minimal coin miqdori
- `coin_max` (optional): Maksimal coin miqdori
- `age_min` (optional): Minimal yosh
- `age_max` (optional): Maksimal yosh
- `fullname` (optional): Ism bo'yicha qidiruv
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (fullname, coin, birthday, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /teachers` - Barcha o'qituvchilar
- `GET /teachers?branch_id=1&status=ACTIVE` - 1-filial aktiv o'qituvchilari
- `GET /teachers?gender=MALE&coin_min=50` - Erkak, 50+ coinli o'qituvchilar
- `GET /teachers?fullname=Davronov` - "Davronov" ismli o'qituvchilar

**Response (200):**
```json
[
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
    "age": 35,
    "description": "Frontend va Backend dasturlash bo'yicha tajribali o'qituvchi",
    "branch": {
      "id": 1,
      "name": "Chilonzor filiali",
      "region": "Toshkent"
    },
    "groups": [
      {
        "id": 1,
        "name": "Frontend-01",
        "status": "ACTIVE",
        "studentCount": 15
      }
    ],
    "_count": {
      "groups": 1
    },
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /teachers/:id - O'qituvchini ID bo'yicha olish

**Endpoint:** `GET /teachers/:id`

**Path Parameters:**
- `id`: O'qituvchi ID (integer)

**Response (200):**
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
  "age": 35,
  "description": "Frontend va Backend dasturlash bo'yicha tajribali o'qituvchi",
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "district": "Chilonzor",
    "center": {
      "id": 1,
      "name": "IT Education Center",
      "region": "Toshkent"
    }
  },
  "groups": [
    {
      "id": 1,
      "name": "Frontend-01",
      "status": "ACTIVE",
      "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
      "start_time": "2025-10-24T09:00:00.000Z",
      "course": {
        "id": 1,
        "name": "Frontend Development",
        "price": 1500000
      },
      "room": {
        "id": 1,
        "name": "A-101",
        "capacity": 25
      },
      "studentGroups": [
        {
          "id": 1,
          "student": {
            "id": 1,
            "fullname": "Ali Valiyev",
            "phone": "+998901111111"
          }
        }
      ]
    }
  ],
  "_count": {
    "groups": 1
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Teacher not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /teachers/:id - O'qituvchini yangilash

**Endpoint:** `PATCH /teachers/:id`

**Path Parameters:**
- `id`: O'qituvchi ID (integer)

**Request Body (Partial Update):**
```json
{
  "fullname": "Davronov Azizbek (Senior)",
  "coin": 150,
  "status": "ACTIVE",
  "description": "Senior Frontend va Backend developer, 10+ yillik tajriba"
}
```

**Response (200):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek (Senior)",
  "email": "azizbek.davronov@example.com",
  "phone": "+998901234567",
  "gender": "MALE",
  "photo": null,
  "birthday": "1990-05-15T00:00:00.000Z",
  "branch_id": 1,
  "coin": 150,
  "status": "ACTIVE",
  "description": "Senior Frontend va Backend developer, 10+ yillik tajriba",
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `fullname` (optional): String, min 2 characters
- `email` (optional): Valid email, unique
- `phone` (optional): String, format: +998XXXXXXXXX
- `gender` (optional): Enum: MALE, FEMALE
- `birthday` (optional): Valid date, age >= 18
- `password` (optional): String, min 6 characters
- `branch_id` (optional): Integer, must exist in database
- `coin` (optional): Integer, min 0
- `status` (optional): Enum: ACTIVE, INACTIVE
- `description` (optional): String

---

## 📋 5. DELETE /teachers/:id - O'qituvchini o'chirish

**Endpoint:** `DELETE /teachers/:id`

**Path Parameters:**
- `id`: O'qituvchi ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "fullname": "Davronov Azizbek",
  "deleted": true,
  "message": "Teacher deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete teacher with active groups",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /teachers/:id/statistics - O'qituvchi statistikasi

**Endpoint:** `GET /teachers/:id/statistics`

**Path Parameters:**
- `id`: O'qituvchi ID (integer)

**Response (200):**
```json
{
  "teacher": {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "coin": 100,
    "status": "ACTIVE"
  },
  "totalGroups": 5,
  "activeGroups": 3,
  "completedGroups": 2,
  "totalStudents": 75,
  "activeStudents": 45,
  "graduatedStudents": 30,
  "totalRevenue": "112500000.00",
  "averageGroupSize": 15,
  "completionRate": "85.00%",
  "averageAttendanceRate": "88.50%",
  "performanceScore": 92.5,
  "monthlyStats": [
    {
      "month": "2025-10",
      "students": 15,
      "groups": 1,
      "revenue": "22500000.00",
      "attendanceRate": "90.00%"
    },
    {
      "month": "2025-09",
      "students": 18,
      "groups": 1,
      "revenue": "27000000.00",
      "attendanceRate": "87.00%"
    }
  ],
  "subjects": [
    {
      "course": "Frontend Development",
      "groups": 3,
      "students": 45
    },
    {
      "course": "Backend Development", 
      "groups": 2,
      "students": 30
    }
  ]
}
```

---

## 📋 7. POST /teachers/:id/add-coin - Coin qo'shish

**Endpoint:** `POST /teachers/:id/add-coin`

**Path Parameters:**
- `id`: O'qituvchi ID (integer)

**Request Body:**
```json
{
  "amount": 50,
  "reason": "Dars o'tkazganlik uchun bonus"
}
```

**Response (200):**
```json
{
  "teacher": {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "previousCoin": 100,
    "newCoin": 150,
    "addedAmount": 50
  },
  "transaction": {
    "id": 1,
    "teacher_id": 1,
    "amount": 50,
    "reason": "Dars o'tkazganlik uchun bonus",
    "createdAt": "2025-10-24T16:00:00.000Z"
  }
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Barcha o'qituvchilarni olish
const getTeachers = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/teachers?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teachers:', error);
    throw error;
  }
};

// 2. Yangi o'qituvchi yaratish
const createTeacher = async (teacherData) => {
  try {
    const response = await axios.post(`${API_BASE}/teachers`, teacherData);
    return response.data;
  } catch (error) {
    console.error('Error creating teacher:', error);
    throw error;
  }
};

// 3. O'qituvchini ID bo'yicha olish
const getTeacherById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/teachers/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching teacher:', error);
    throw error;
  }
};

// 4. O'qituvchini yangilash
const updateTeacher = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/teachers/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating teacher:', error);
    throw error;
  }
};

// 5. O'qituvchini o'chirish
const deleteTeacher = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/teachers/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting teacher:', error);
    throw error;
  }
};

// 6. O'qituvchi statistikasini olish
const getTeacherStatistics = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/teachers/${id}/statistics`);
    return response.data;  
  } catch (error) {
    console.error('Error fetching teacher statistics:', error);
    throw error;
  }
};

// 7. Coin qo'shish
const addCoinToTeacher = async (id, amount, reason) => {
  try {
    const response = await axios.post(`${API_BASE}/teachers/${id}/add-coin`, {
      amount,
      reason
    });
    return response.data;
  } catch (error) {
    console.error('Error adding coin:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useTeachers = (filters = {}) => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTeachers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/teachers?${params}`);
      setTeachers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createTeacher = async (teacherData) => {
    try {
      const response = await axios.post('http://localhost:5000/teachers', teacherData);
      await fetchTeachers(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateTeacher = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/teachers/${id}`, updateData);
      await fetchTeachers(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteTeacher = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/teachers/${id}`);
      await fetchTeachers(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addCoin = async (id, amount, reason) => {
    try {
      const response = await axios.post(`http://localhost:5000/teachers/${id}/add-coin`, {
        amount,
        reason
      });
      await fetchTeachers(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [JSON.stringify(filters)]);

  return {
    teachers,
    loading,
    error,
    refetch: fetchTeachers,
    createTeacher,
    updateTeacher,
    deleteTeacher,
    addCoin
  };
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
    "gender must be one of the following values: MALE, FEMALE"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Teacher not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Teacher with this email already exists",
  "error": "Conflict"
}
```

---

## 🎯 TEACHERS API Xususiyatlar

### ✅ Relationships
- **Branch**: Har bir o'qituvchi bitta filialga tegishli
- **Groups**: O'qituvchi bir nechta guruhga dars o'tkazishi mumkin
- **Center**: Branch orqali markazga bog'langan

### ✅ Business Rules
- Email unique bo'lishi kerak
- Yoshi kamida 18 bo'lishi kerak
- Phone format: +998XXXXXXXXX
- Gender enum: MALE, FEMALE
- Status enum: ACTIVE, INACTIVE
- Aktiv guruhlari bo'lgan o'qituvchini o'chirib bo'lmaydi

### ✅ Features
- Multiple filtering options
- Age calculation automatic
- Coin management system
- Statistics endpoint
- Group count included
- Performance tracking

**Swagger Documentation**: http://localhost:5000/api/docs#/teachers

Bu to'liq TEACHERS API dokumentatsiya! 👨‍🏫✨