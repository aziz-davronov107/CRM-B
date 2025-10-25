# 🔗 STUDENT-GROUPS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/student-groups`
- **Model Fields**: `id`, `group_id`, `student_id`, `createdAt`, `updatedAt`

---

## 📋 1. POST /student-groups - Talabani guruhga qo'shish

**Endpoint:** `POST /student-groups`

**Request Body:**
```json
{
  "group_id": 1,
  "student_id": 1
}
```

**Response (201 - Success):**
```json
{
  "id": 1,
  "group_id": 1,
  "student_id": 1,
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
  "student": {
    "id": 1,
    "fullname": "Ali Valiyev",
    "email": "ali.valiyev@example.com",
    "phone": "+998901111111",
    "status": "ACTIVE"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `group_id`: Required, integer, must exist in database
- `student_id`: Required, integer, must exist in database
- Talaba allaqachon shu guruhda bo'lmasligi kerak
- Guruh ACTIVE holatda bo'lishi kerak
- Talaba ACTIVE holatda bo'lishi kerak

---

## 📋 2. GET /student-groups - Barcha talaba-guruh bog'lanishlarini olish

**Endpoint:** `GET /student-groups`

**Query Parameters:**
- `group_id` (optional): Guruh ID bo'yicha filter
- `student_id` (optional): Talaba ID bo'yicha filter
- `branch_id` (optional): Filial ID bo'yicha filter (guruh orqali)
- `course_id` (optional): Kurs ID bo'yicha filter (guruh orqali)
- `teacher_id` (optional): O'qituvchi ID bo'yicha filter (guruh orqali)
- `status` (optional): Guruh yoki talaba statusi bo'yicha filter
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /student-groups` - Barcha bog'lanishlar
- `GET /student-groups?group_id=1` - 1-guruh talabalari
- `GET /student-groups?student_id=1` - 1-talaba guruhlari
- `GET /student-groups?branch_id=1&status=ACTIVE` - 1-filial aktiv bog'lanishlar

**Response (200):**
```json
[
  {
    "id": 1,
    "group_id": 1,
    "student_id": 1,
    "group": {
      "id": 1,
      "name": "Frontend-01",
      "status": "ACTIVE",
      "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
      "start_time": "09:00",
      "course": {
        "id": 1,
        "name": "Frontend Development",
        "price": 1500000
      },
      "teacher": {
        "id": 1,
        "fullname": "Davronov Azizbek"
      },
      "room": {
        "id": 1,
        "name": "A-101"
      },
      "branch": {
        "id": 1,
        "name": "Chilonzor filiali",
        "region": "Toshkent"
      }
    },
    "student": {
      "id": 1,
      "fullname": "Ali Valiyev",
      "email": "ali.valiyev@example.com",
      "phone": "+998901111111",
      "status": "ACTIVE"
    },
    "attendances": [
      {
        "id": 1,
        "date": "2025-10-24T00:00:00.000Z",
        "status": "PRESENT",
        "note": "Vaqtida keldi"
      }
    ],
    "_count": {
      "attendances": 1
    },
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /student-groups/:id - Bog'lanishni ID bo'yicha olish

**Endpoint:** `GET /student-groups/:id`

**Path Parameters:**
- `id`: Bog'lanish ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "group_id": 1,
  "student_id": 1,
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "status": "ACTIVE",
    "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
    "start_time": "2025-10-24T09:00:00.000Z",
    "start_date": "2025-11-01T00:00:00.000Z",
    "end_date": "2026-05-01T00:00:00.000Z",
    "course": {
      "id": 1,
      "name": "Frontend Development",
      "price": 1500000,
      "duration_hours": 144,
      "duration_months": 6,
      "description": "HTML, CSS, JavaScript, React dasturlashni o'rganish"
    },
    "teacher": {
      "id": 1,
      "fullname": "Davronov Azizbek",
      "email": "azizbek.davronov@example.com",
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
      "region": "Toshkent",
      "district": "Chilonzor"
    }
  },
  "student": {
    "id": 1,
    "fullname": "Ali Valiyev",
    "email": "ali.valiyev@example.com",
    "phone": "+998901111111",
    "gender": "MALE",
    "birthday": "2000-03-20T00:00:00.000Z",
    "status": "ACTIVE",
    "age": 25
  },
  "attendances": [
    {
      "id": 1,
      "date": "2025-10-24T00:00:00.000Z",
      "status": "PRESENT",
      "note": "Vaqtida keldi"
    },
    {
      "id": 2,
      "date": "2025-10-23T00:00:00.000Z",
      "status": "LATE",
      "note": "10 daqiqa kech keldi"
    }
  ],
  "_count": {
    "attendances": 2
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Student-Group relationship not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /student-groups/:id - Bog'lanishni yangilash

**Endpoint:** `PATCH /student-groups/:id`

**Path Parameters:**
- `id`: Bog'lanish ID (integer)

**Request Body (Partial Update):**
```json
{
  "group_id": 2
}
```

**Response (200):**
```json
{
  "id": 1,
  "group_id": 2,
  "student_id": 1,
  "group": {
    "id": 2,
    "name": "Backend-01",
    "status": "ACTIVE"
  },
  "student": {
    "id": 1,
    "fullname": "Ali Valiyev"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `group_id` (optional): Integer, must exist in database
- `student_id` (optional): Integer, must exist in database
- Yangi bog'lanish unique bo'lishi kerak

---

## 📋 5. DELETE /student-groups/:id - Talabani guruhdan chiqarish

**Endpoint:** `DELETE /student-groups/:id`

**Path Parameters:**
- `id`: Bog'lanish ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "student": "Ali Valiyev",
  "group": "Frontend-01",
  "deleted": true,
  "message": "Student removed from group successfully"
}
```

---

## 📋 6. GET /student-groups/group/:groupId/students - Guruh talabalarini olish

**Endpoint:** `GET /student-groups/group/:groupId/students`

**Path Parameters:**
- `groupId`: Guruh ID (integer)

**Query Parameters:**
- `status` (optional): Talaba statusi bo'yicha filter
- `with_attendance` (optional): Davomat ma'lumotlari bilan (true/false)

**Response (200):**
```json
{
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "course": "Frontend Development",
    "teacher": "Davronov Azizbek"
  },
  "totalStudents": 15,
  "students": [
    {
      "id": 1,
      "student": {
        "id": 1,
        "fullname": "Ali Valiyev",
        "email": "ali.valiyev@example.com",
        "phone": "+998901111111",
        "status": "ACTIVE"
      },
      "enrolledAt": "2025-10-24T14:30:00.000Z",
      "attendanceStats": {
        "totalClasses": 20,
        "attended": 18,
        "missed": 2,
        "rate": "90.00%"
      }
    }
  ]
}
```

---

## 📋 7. GET /student-groups/student/:studentId/groups - Talaba guruhlarini olish

**Endpoint:** `GET /student-groups/student/:studentId/groups`

**Path Parameters:**
- `studentId`: Talaba ID (integer)

**Query Parameters:**
- `status` (optional): Guruh statusi bo'yicha filter
- `current` (optional): Joriy guruhlar (true/false)

**Response (200):**
```json
{
  "student": {
    "id": 1,
    "fullname": "Ali Valiyev",
    "email": "ali.valiyev@example.com",
    "status": "ACTIVE"
  },
  "totalGroups": 3,
  "groups": [
    {
      "id": 1,
      "group": {
        "id": 1,
        "name": "Frontend-01",
        "status": "ACTIVE",
        "course": {
          "id": 1,
          "name": "Frontend Development",
          "price": 1500000
        },
        "teacher": {
          "id": 1,
          "fullname": "Davronov Azizbek"
        },
        "branch": {
          "id": 1,
          "name": "Chilonzor filiali"
        }
      },
      "enrolledAt": "2025-10-24T14:30:00.000Z",
      "attendanceRate": "90.00%",
      "isActive": true
    }
  ]
}
```

---

## 📋 8. POST /student-groups/bulk-enroll - Ko'p talabani guruhga qo'shish

**Endpoint:** `POST /student-groups/bulk-enroll`

**Request Body:**
```json
{
  "group_id": 1,
  "student_ids": [1, 2, 3, 4, 5]
}
```

**Response (201):**
```json
{
  "group": {
    "id": 1,
    "name": "Frontend-01"
  },
  "successful": [
    {
      "id": 1,
      "student_id": 1,
      "student_name": "Ali Valiyev"
    },
    {
      "id": 2,
      "student_id": 2,
      "student_name": "Vali Aliyev"
    }
  ],
  "failed": [
    {
      "student_id": 3,
      "student_name": "Anvar Karimov",
      "reason": "Student already in this group"
    }
  ],
  "summary": {
    "total": 5,
    "successful": 2,
    "failed": 3
  }
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Talabani guruhga qo'shish
const enrollStudent = async (groupId, studentId) => {
  try {
    const response = await axios.post(`${API_BASE}/student-groups`, {
      group_id: groupId,
      student_id: studentId
    });
    return response.data;
  } catch (error) {
    console.error('Error enrolling student:', error);
    throw error;
  }
};

// 2. Barcha bog'lanishlarni olish
const getStudentGroups = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/student-groups?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching student-groups:', error);
    throw error;
  }
};

// 3. Guruh talabalarini olish
const getGroupStudents = async (groupId, withAttendance = false) => {
  try {
    let url = `${API_BASE}/student-groups/group/${groupId}/students`;
    if (withAttendance) url += '?with_attendance=true';
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching group students:', error);
    throw error;
  }
};

// 4. Talaba guruhlarini olish
const getStudentGroups = async (studentId, current = false) => {
  try {
    let url = `${API_BASE}/student-groups/student/${studentId}/groups`;
    if (current) url += '?current=true';
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching student groups:', error);
    throw error;
  }
};

// 5. Talabani guruhdan chiqarish
const removeStudentFromGroup = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/student-groups/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error removing student from group:', error);
    throw error;
  }
};

// 6. Ko'p talabani guruhga qo'shish
const bulkEnrollStudents = async (groupId, studentIds) => {
  try {
    const response = await axios.post(`${API_BASE}/student-groups/bulk-enroll`, {
      group_id: groupId,
      student_ids: studentIds
    });
    return response.data;
  } catch (error) {
    console.error('Error bulk enrolling students:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useStudentGroups = (filters = {}) => {
  const [studentGroups, setStudentGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudentGroups = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/student-groups?${params}`);
      setStudentGroups(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const enrollStudent = async (groupId, studentId) => {
    try {
      const response = await axios.post('http://localhost:5000/student-groups', {
        group_id: groupId,
        student_id: studentId
      });
      await fetchStudentGroups(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/student-groups/${id}`);
      await fetchStudentGroups(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const bulkEnroll = async (groupId, studentIds) => {
    try {
      const response = await axios.post('http://localhost:5000/student-groups/bulk-enroll', {
        group_id: groupId,
        student_ids: studentIds
      });
      await fetchStudentGroups(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchStudentGroups();
  }, [JSON.stringify(filters)]);

  return {
    studentGroups,
    loading,
    error,
    refetch: fetchStudentGroups,
    enrollStudent,
    removeStudent,
    bulkEnroll
  };
};

// Group students hook
const useGroupStudents = (groupId) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async (withAttendance = false) => {
    if (!groupId) return;
    
    setLoading(true);
    try {
      let url = `http://localhost:5000/student-groups/group/${groupId}/students`;
      if (withAttendance) url += '?with_attendance=true';
      
      const response = await axios.get(url);
      setStudents(response.data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [groupId]);

  return { students, loading, refetch: fetchStudents };
};
```

---

## 🛡️ Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": [
    "group_id must be a number",
    "student_id must be a number"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Student-Group relationship not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Student is already enrolled in this group",
  "error": "Conflict"
}
```

---

## 🎯 STUDENT-GROUPS API Xususiyatlar

### ✅ Relationships
- **Group**: Har bir bog'lanish bitta guruhga tegishli
- **Student**: Har bir bog'lanish bitta talabaga tegishli
- **Attendances**: Bog'lanish orqali davomat yozuvlari
- **Branch/Course/Teacher**: Group orqali bog'langan

### ✅ Business Rules
- Talaba va guruh kombinatsiyasi unique bo'lishi kerak
- Faqat aktiv talabalar va guruhlar bog'lanishi mumkin
- Guruh sig'imi nazorat qilinadi
- Davomat yozuvlari bog'lanish orqali yaratiladi

### ✅ Features
- Bulk enrollment support
- Group capacity management
- Attendance integration
- Multiple filtering options
- Statistics calculation
- Relationship validation
- Detailed information inclusion

**Swagger Documentation**: http://localhost:5000/api/docs#/student-groups

Bu to'liq STUDENT-GROUPS API dokumentatsiya! 🔗✨