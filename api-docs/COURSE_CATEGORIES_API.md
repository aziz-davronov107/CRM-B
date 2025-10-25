# 📚 COURSE CATEGORIES API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/course-categories`
- **Model Fields**: `id`, `name`, `branch_id`, `createdAt`, `updatedAt`

---

## 📋 1. POST /course-categories - Yangi kurs kategoriyasi yaratish

**Endpoint:** `POST /course-categories`

**Request Body:**
```json
{
  "name": "Dasturlash",
  "branch_id": 1
}
```

**Response (201 - Success):**
```json
{
  "id": 1,
  "name": "Dasturlash",
  "branch_id": 1,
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
- `name`: Required, string, min 1 character
- `branch_id`: Required, integer, must exist in database

---

## 📋 2. GET /course-categories - Barcha kategoriyalarni olish

**Endpoint:** `GET /course-categories`

**Query Parameters:**
- `branch_id` (optional): Filial ID bo'yicha filter
- `name` (optional): Nom bo'yicha qidiruv
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /course-categories` - Barcha kategoriyalar
- `GET /course-categories?branch_id=1` - 1-filial kategoriyalari
- `GET /course-categories?name=Dasturlash` - "Dasturlash" kategoriyasi
- `GET /course-categories?sortBy=name&sortOrder=asc` - Nom bo'yicha o'suvchi

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Dasturlash",
    "branch_id": 1,
    "branch": {
      "id": 1,
      "name": "Chilonzor filiali",
      "region": "Toshkent",
      "center": {
        "id": 1,
        "name": "IT Education Center"
      }
    },
    "courses": [
      {
        "id": 1,
        "name": "Frontend Development",
        "status": "ACTIVE",
        "price": 1500000
      },
      {
        "id": 2,
        "name": "Backend Development",
        "status": "ACTIVE",
        "price": 1800000
      }
    ],
    "_count": {
      "courses": 2
    },
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /course-categories/:id - Kategoriyani ID bo'yicha olish

**Endpoint:** `GET /course-categories/:id`

**Path Parameters:**
- `id`: Kategoriya ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "Dasturlash",
  "branch_id": 1,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "district": "Chilonzor",
    "address": "Chilonzor 9-kvartal",
    "center": {
      "id": 1,
      "name": "IT Education Center",
      "region": "Toshkent"
    }
  },
  "courses": [
    {
      "id": 1,
      "name": "Frontend Development",
      "status": "ACTIVE",
      "price": 1500000,
      "duration_hours": 144,
      "duration_months": 6,
      "description": "HTML, CSS, JavaScript, React dasturlashni o'rganish",
      "groups": [
        {
          "id": 1,
          "name": "Frontend-01",
          "status": "ACTIVE"
        }
      ]
    },
    {
      "id": 2,
      "name": "Backend Development",
      "status": "ACTIVE",
      "price": 1800000,
      "duration_hours": 168,
      "duration_months": 7,
      "description": "Node.js, Express, MongoDB backend dasturlash"
    }
  ],
  "_count": {
    "courses": 2
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Course category not found",
  "error": "Not Found"
}
```

---

## 📋 4. PUT /course-categories/:id - Kategoriyani yangilash

**Endpoint:** `PUT /course-categories/:id`

**Path Parameters:**
- `id`: Kategoriya ID (integer)

**Request Body:**
```json
{
  "name": "Yangilangan Dasturlash",
  "branch_id": 1
}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Yangilangan Dasturlash",
  "branch_id": 1,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `name`: Required, string, min 1 character
- `branch_id`: Required, integer, must exist in database

---

## 📋 5. DELETE /course-categories/:id - Kategoriyani o'chirish

**Endpoint:** `DELETE /course-categories/:id`

**Path Parameters:**
- `id`: Kategoriya ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "Dasturlash",
  "deleted": true,
  "message": "Course category deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete category with existing courses",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /course-categories/:id/statistics - Kategoriya statistikasi

**Endpoint:** `GET /course-categories/:id/statistics`

**Path Parameters:**
- `id`: Kategoriya ID (integer)

**Response (200):**
```json
{
  "category": {
    "id": 1,
    "name": "Dasturlash"
  },
  "totalCourses": 5,
  "activeCourses": 4,
  "inactiveCourses": 1,
  "totalGroups": 8,
  "activeGroups": 6,
  "totalStudents": 120,
  "averagePrice": "1650000.00",
  "averageDuration": 6.2,
  "coursesByStatus": {
    "ACTIVE": 4,
    "INACTIVE": 1
  },
  "monthlyEnrollments": [
    {
      "month": "2025-10",
      "students": 25
    },
    {
      "month": "2025-09",
      "students": 30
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

// 1. Barcha kategoriyalarni olish
const getCategories = async (branchId = null, name = null) => {
  try {
    let url = `${API_BASE}/course-categories?`;
    const params = [];
    
    if (branchId) params.push(`branch_id=${branchId}`);
    if (name) params.push(`name=${name}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// 2. Yangi kategoriya yaratish
const createCategory = async (categoryData) => {
  try {
    const response = await axios.post(`${API_BASE}/course-categories`, {
      name: categoryData.name,
      branch_id: categoryData.branch_id
    });
    return response.data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

// 3. Kategoriyani ID bo'yicha olish
const getCategoryById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/course-categories/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching category:', error);
    throw error;
  }
};

// 4. Kategoriyani yangilash
const updateCategory = async (id, updateData) => {
  try {
    const response = await axios.put(`${API_BASE}/course-categories/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
};

// 5. Kategoriyani o'chirish
const deleteCategory = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/course-categories/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
};

// 6. Kategoriya statistikasini olish
const getCategoryStatistics = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/course-categories/${id}/statistics`);
    return response.data;
  } catch (error) {
    console.error('Error fetching category statistics:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useCategories = (branchId = null) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let url = 'http://localhost:5000/course-categories';
      if (branchId) url += `?branch_id=${branchId}`;
      
      const response = await axios.get(url);
      setCategories(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createCategory = async (categoryData) => {
    try {
      const response = await axios.post('http://localhost:5000/course-categories', categoryData);
      await fetchCategories(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCategory = async (id, updateData) => {
    try {
      const response = await axios.put(`http://localhost:5000/course-categories/${id}`, updateData);
      await fetchCategories(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteCategory = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/course-categories/${id}`);
      await fetchCategories(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [branchId]);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory
  };
};

// Category statistics hook
const useCategoryStatistics = (categoryId) => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStatistics = async () => {
    if (!categoryId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/course-categories/${categoryId}/statistics`);
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, [categoryId]);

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
    "branch_id must be a number"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Course category not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Category name already exists in this branch",
  "error": "Conflict"
}
```

---

## 🎯 COURSE CATEGORIES API Xususiyatlar

### ✅ Relationships
- **Branch**: Har bir kategoriya bitta filialga tegishli
- **Courses**: Kategoriyada bir nechta kurs bo'lishi mumkin
- **Center**: Branch orqali markazga bog'langan

### ✅ Business Rules
- Kategoriya nomi filial ichida unique bo'lishi kerak
- Kurslari bo'lgan kategoriyani o'chirib bo'lmaydi
- Har bir kategoriya bitta filialga tegishli bo'lishi kerak

### ✅ Features
- Filter by branch, search by name
- Pagination support
- Sorting by multiple fields
- Statistics endpoint
- Course count included
- Detailed relationships

**Swagger Documentation**: http://localhost:5000/api/docs#/course-categories

Bu to'liq COURSE CATEGORIES API dokumentatsiya! 📚✨