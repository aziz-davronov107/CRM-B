# 📖 COURSES API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/courses`
- **Model Fields**: `id`, `branch_id`, `category_id`, `name`, `status`, `price`, `duration_hours`, `duration_months`, `description`, `createdAt`, `updatedAt`

---

## 📋 1. POST /courses - Yangi kurs yaratish

**Endpoint:** `POST /courses`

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

**Response (201 - Success):**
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
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "center": {
      "id": 1,
      "name": "IT Education Center"
    }
  },
  "category": {
    "id": 1,
    "name": "Dasturlash"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `branch_id`: Required, integer, must exist in database
- `category_id`: Required, integer, must exist in database and belong to same branch
- `name`: Required, string, min 1 character
- `status`: Required, enum: ACTIVE, INACTIVE
- `price`: Required, integer, min 0
- `duration_hours`: Required, integer, min 1
- `duration_months`: Required, integer, min 1  
- `description`: Optional, string

---

## 📋 2. GET /courses - Barcha kurslarni olish

**Endpoint:** `GET /courses`

**Query Parameters:**
- `branch_id` (optional): Filial ID bo'yicha filter
- `category_id` (optional): Kategoriya ID bo'yicha filter
- `status` (optional): Status bo'yicha filter (ACTIVE, INACTIVE)
- `price_min` (optional): Minimal narx
- `price_max` (optional): Maksimal narx
- `duration_min` (optional): Minimal davomiyligi (oylar)
- `duration_max` (optional): Maksimal davomiyligi (oylar)
- `name` (optional): Nom bo'yicha qidiruv
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, price, duration_months, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /courses` - Barcha kurslar
- `GET /courses?branch_id=1&status=ACTIVE` - 1-filial aktiv kurslari
- `GET /courses?price_min=1000000&price_max=2000000` - 1-2 mln narxdagi kurslar
- `GET /courses?name=Frontend` - "Frontend" nomli kurslar

**Response (200):**
```json
[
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
      "name": "Chilonzor filiali",
      "region": "Toshkent"
    },
    "category": {
      "id": 1,
      "name": "Dasturlash"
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

## 📋 3. GET /courses/:id - Kursni ID bo'yicha olish

**Endpoint:** `GET /courses/:id`

**Path Parameters:**
- `id`: Kurs ID (integer)

**Response (200):**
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
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "district": "Chilonzor",
    "center": {
      "id": 1,
      "name": "IT Education Center",
      "region": "Toshkent"
    }
  },
  "category": {
    "id": 1,
    "name": "Dasturlash"
  },
  "groups": [
    {
      "id": 1,
      "name": "Frontend-01",
      "status": "ACTIVE",
      "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
      "start_time": "2025-10-24T09:00:00.000Z",
      "room": {
        "id": 1,
        "name": "A-101",
        "capacity": 25
      },
      "teacher": {
        "id": 1,
        "fullname": "Davronov Azizbek",
        "phone": "+998901234567"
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
  "message": "Course not found",
  "error": "Not Found"
}
```

---

## 📋 4. PUT /courses/:id - Kursni yangilash

**Endpoint:** `PUT /courses/:id`

**Path Parameters:**
- `id`: Kurs ID (integer)

**Request Body:**
```json
{
  "branch_id": 1,
  "category_id": 1,
  "name": "Advanced Frontend Development",
  "status": "ACTIVE",
  "price": 1800000,
  "duration_hours": 168,
  "duration_months": 7,
  "description": "HTML, CSS, JavaScript, React, TypeScript, Next.js dasturlash"
}
```

**Response (200):**
```json
{
  "id": 1,
  "branch_id": 1,
  "category_id": 1,
  "name": "Advanced Frontend Development",
  "status": "ACTIVE",
  "price": 1800000,
  "duration_hours": 168,
  "duration_months": 7,
  "description": "HTML, CSS, JavaScript, React, TypeScript, Next.js dasturlash",
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "category": {
    "id": 1,
    "name": "Dasturlash"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `branch_id`: Required, integer, must exist in database
- `category_id`: Required, integer, must exist in database and belong to same branch
- `name`: Required, string, min 1 character
- `status`: Required, enum: ACTIVE, INACTIVE
- `price`: Required, integer, min 0
- `duration_hours`: Required, integer, min 1
- `duration_months`: Required, integer, min 1
- `description`: Optional, string

---

## 📋 5. DELETE /courses/:id - Kursni o'chirish

**Endpoint:** `DELETE /courses/:id`

**Path Parameters:**
- `id`: Kurs ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "Frontend Development",
  "deleted": true,
  "message": "Course deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete course with active groups",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /courses/:id/statistics - Kurs statistikasi

**Endpoint:** `GET /courses/:id/statistics`

**Path Parameters:**
- `id`: Kurs ID (integer)

**Response (200):**
```json
{
  "course": {
    "id": 1,
    "name": "Frontend Development",
    "price": 1500000,
    "duration_months": 6
  },
  "totalGroups": 3,
  "activeGroups": 2,
  "completedGroups": 1,
  "totalStudents": 45,
  "activeStudents": 30,
  "graduatedStudents": 15,
  "totalRevenue": "67500000.00",
  "averageGroupSize": 15,
  "completionRate": "75.00%",
  "monthlyEnrollments": [
    {
      "month": "2025-10",
      "students": 15,
      "revenue": "22500000.00"
    },
    {
      "month": "2025-09",  
      "students": 12,
      "revenue": "18000000.00"
    }
  ],
  "attendanceRate": "85.50%"
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Barcha kurslarni olish
const getCourses = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/courses?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching courses:', error);
    throw error;
  }
};

// 2. Yangi kurs yaratish
const createCourse = async (courseData) => {
  try {
    const response = await axios.post(`${API_BASE}/courses`, courseData);
    return response.data;
  } catch (error) {
    console.error('Error creating course:', error);
    throw error;
  }
};

// 3. Kursni ID bo'yicha olish
const getCourseById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/courses/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course:', error);
    throw error;
  }
};

// 4. Kursni yangilash
const updateCourse = async (id, updateData) => {
  try {
    const response = await axios.put(`${API_BASE}/courses/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

// 5. Kursni o'chirish
const deleteCourse = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/courses/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

// 6. Kurs statistikasini olish
const getCourseStatistics = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/courses/${id}/statistics`);
    return response.data;
  } catch (error) {
    console.error('Error fetching course statistics:', error);
    throw error;
  }
};

// 7. Filial kurslarini olish
const getCoursesByBranch = async (branchId, status = 'ACTIVE') => {
  try {
    const response = await axios.get(`${API_BASE}/courses?branch_id=${branchId}&status=${status}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching branch courses:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useCourses = (filters = {}) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/courses?${params}`);
      setCourses(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createCourse = async (courseData) => {
    try {
      const response = await axios.post('http://localhost:5000/courses', courseData);
      await fetchCourses(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCourse = async (id, updateData) => {
    try {
      const response = await axios.put(`http://localhost:5000/courses/${id}`, updateData);
      await fetchCourses(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteCourse = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/courses/${id}`);
      await fetchCourses(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [JSON.stringify(filters)]);

  return {
    courses,
    loading,
    error,
    refetch: fetchCourses,
    createCourse,  
    updateCourse,
    deleteCourse
  };
};

// Course statistics hook
const useCourseStatistics = (courseId) => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStatistics = async () => {
    if (!courseId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/courses/${courseId}/statistics`);
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, [courseId]);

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
    "name should not be empty",
    "price must be a positive number",
    "status must be one of the following values: ACTIVE, INACTIVE"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Course not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Course name already exists in this branch",
  "error": "Conflict"
}
```

---

## 🎯 COURSES API Xususiyatlar

### ✅ Relationships
- **Branch**: Har bir kurs bitta filialga tegishli
- **Category**: Har bir kurs bitta kategoriyaga tegishli
- **Groups**: Kursda bir nechta guruh bo'lishi mumkin
- **Center**: Branch orqali markazga bog'langan

### ✅ Business Rules
- Kurs nomi filial ichida unique bo'lishi kerak
- Kategoriya va filial bir xil bo'lishi kerak
- Status enum: ACTIVE, INACTIVE
- Aktiv guruhlari bo'lgan kursni o'chirib bo'lmaydi
- Narx va davomiyligi musbat son bo'lishi kerak

### ✅ Features
- Multiple filtering options
- Price and duration range filtering
- Pagination support
- Sorting by multiple fields
- Statistics endpoint
- Group count included
- Advanced search capabilities

**Swagger Documentation**: http://localhost:5000/api/docs#/courses

Bu to'liq COURSES API dokumentatsiya! 📖✨