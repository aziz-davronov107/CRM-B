# 👥 GROUPS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/groups`
- **Model Fields**: `id`, `name`, `course_id`, `room_id`, `teacher_id`, `status`, `days`, `start_time`, `start_date`, `end_date`, `branch_id`, `createdAt`, `updatedAt`

---

## 📋 1. POST /groups - Yangi guruh yaratish

**Endpoint:** `POST /groups`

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

**Response (201 - Success):**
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
    "name": "Chilonzor filiali",
    "region": "Toshkent"
  },
  "course": {
    "id": 1,
    "name": "Frontend Development",
    "price": 1500000,
    "duration_months": 6
  },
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
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `name`: Required, string, min 1 character
- `course_id`: Required, integer, must exist in database
- `room_id`: Required, integer, must exist in database
- `teacher_id`: Required, integer, must exist in database
- `status`: Required, enum: ACTIVE, INACTIVE, COMPLETED, CANCELLED
- `days`: Required, array of enum: MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY
- `start_time`: Required, ISO date string
- `start_date`: Required, ISO date string
- `end_date`: Required, ISO date string, must be after start_date
- `branch_id`: Required, integer, must exist in database

---

## 📋 2. GET /groups - Barcha guruhlarni olish

**Endpoint:** `GET /groups`

**Query Parameters:**
- `branch_id` (optional): Filial ID bo'yicha filter
- `course_id` (optional): Kurs ID bo'yicha filter
- `teacher_id` (optional): O'qituvchi ID bo'yicha filter
- `room_id` (optional): Xona ID bo'yicha filter
- `status` (optional): Status bo'yicha filter (ACTIVE, INACTIVE, COMPLETED, CANCELLED)
- `day` (optional): Kun bo'yicha filter (MONDAY, TUESDAY, etc.)
- `start_date_from` (optional): Boshlanish sanasidan keyin (YYYY-MM-DD)
- `start_date_to` (optional): Boshlanish sanasigacha (YYYY-MM-DD)
- `name` (optional): Nom bo'yicha qidiruv
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, start_date, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /groups` - Barcha guruhlar
- `GET /groups?branch_id=1&status=ACTIVE` - 1-filial aktiv guruhlari
- `GET /groups?teacher_id=1&day=MONDAY` - 1-o'qituvchi dushanba guruhlari
- `GET /groups?course_id=1&start_date_from=2025-11-01` - Kurs va sanadan keyin

**Response (200):**
```json
[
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
      "name": "Chilonzor filiali",
      "region": "Toshkent"
    },
    "course": {
      "id": 1,
      "name": "Frontend Development",
      "price": 1500000,
      "category": {
        "id": 1,
        "name": "Dasturlash"
      }
    },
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

## 📋 3. GET /groups/:id - Guruhni ID bo'yicha olish

**Endpoint:** `GET /groups/:id`

**Path Parameters:**
- `id`: Guruh ID (integer)

**Response (200):**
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
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "district": "Chilonzor",
    "center": {
      "id": 1,
      "name": "IT Education Center"
    }
  },
  "course": {
    "id": 1,
    "name": "Frontend Development",
    "price": 1500000,
    "duration_hours": 144,
    "duration_months": 6,
    "description": "HTML, CSS, JavaScript, React dasturlashni o'rganish",
    "category": {
      "id": 1,
      "name": "Dasturlash"
    }
  },
  "room": {
    "id": 1,
    "name": "A-101",
    "capacity": 25
  },
  "teacher": {
    "id": 1,
    "fullname": "Davronov Azizbek",
    "email": "azizbek.davronov@example.com",
    "phone": "+998901234567",
    "status": "ACTIVE"
  },
  "studentGroups": [
    {
      "id": 1,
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
  "message": "Group not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /groups/:id - Guruhni yangilash

**Endpoint:** `PATCH /groups/:id`

**Path Parameters:**
- `id`: Guruh ID (integer)

**Request Body (Partial Update):**
```json
{
  "name": "Frontend-01 (Advanced)",
  "status": "ACTIVE",
  "days": ["MONDAY", "WEDNESDAY", "FRIDAY", "SATURDAY"],
  "start_time": "2025-10-24T10:00:00.000Z"
}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Frontend-01 (Advanced)",
  "course_id": 1,
  "room_id": 1,
  "teacher_id": 1,
  "status": "ACTIVE",
  "days": ["MONDAY", "WEDNESDAY", "FRIDAY", "SATURDAY"],
  "start_time": "2025-10-24T10:00:00.000Z",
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
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

---

## 📋 5. DELETE /groups/:id - Guruhni o'chirish

**Endpoint:** `DELETE /groups/:id`

**Path Parameters:**
- `id`: Guruh ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "Frontend-01",
  "deleted": true,
  "message": "Group deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete group with active students",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /groups/:id/schedule - Guruh jadvali

**Endpoint:** `GET /groups/:id/schedule`

**Path Parameters:**
- `id`: Guruh ID (integer)

**Query Parameters:**
- `week` (optional): Hafta (YYYY-MM-DD format, haftaning dushanba kuni)
- `month` (optional): Oy (YYYY-MM format)

**Response (200):**
```json
{
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "days": ["MONDAY", "WEDNESDAY", "FRIDAY"],
    "start_time": "09:00"
  },
  "period": {
    "start_date": "2025-10-21",
    "end_date": "2025-10-27",
    "type": "week"
  },
  "schedule": [
    {
      "date": "2025-10-21",
      "day": "MONDAY",
      "time": "09:00-11:00",
      "hasClass": true,
      "attendances": [
        {
          "student": "Ali Valiyev",
          "status": "PRESENT"
        },
        {
          "student": "Vali Aliyev", 
          "status": "LATE"
        }
      ]
    },
    {
      "date": "2025-10-22",
      "day": "TUESDAY",
      "hasClass": false
    },
    {
      "date": "2025-10-23",
      "day": "WEDNESDAY",
      "time": "09:00-11:00",
      "hasClass": true,
      "attendances": [
        {
          "student": "Ali Valiyev",
          "status": "PRESENT"
        }
      ]
    }
  ]
}
```

---

## 📋 7. GET /groups/:id/statistics - Guruh statistikasi

**Endpoint:** `GET /groups/:id/statistics`

**Path Parameters:**
- `id`: Guruh ID (integer)

**Response (200):**
```json
{
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "status": "ACTIVE",
    "course": "Frontend Development"
  },
  "totalStudents": 15,
  "activeStudents": 14,
  "inactiveStudents": 1,
  "totalClasses": 48,
  "completedClasses": 20,
  "remainingClasses": 28,
  "progressPercentage": "41.67%",
  "totalRevenue": "22500000.00",
  "averageAttendanceRate": "87.50%",
  "studentAttendance": [
    {
      "student": {
        "id": 1,
        "fullname": "Ali Valiyev"
      },
      "totalClasses": 20,
      "attended": 18,
      "missed": 2,
      "rate": "90.00%"
    }
  ],
  "monthlyProgress": [
    {
      "month": "2025-10",
      "classesHeld": 8,
      "averageAttendance": "88.00%"
    },
    {
      "month": "2025-09",
      "classesHeld": 12,
      "averageAttendance": "87.00%"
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

// 1. Barcha guruhlarni olish
const getGroups = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/groups?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching groups:', error);
    throw error;
  }
};

// 2. Yangi guruh yaratish
const createGroup = async (groupData) => {
  try {
    const response = await axios.post(`${API_BASE}/groups`, groupData);
    return response.data;
  } catch (error) {
    console.error('Error creating group:', error);
    throw error;
  }
};

// 3. Guruhni ID bo'yicha olish
const getGroupById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/groups/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching group:', error);
    throw error;
  }
};

// 4. Guruhni yangilash
const updateGroup = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/groups/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating group:', error);
    throw error;
  }
};

// 5. Guruhni o'chirish
const deleteGroup = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/groups/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting group:', error);
    throw error;
  }
};

// 6. Guruh jadvalini olish
const getGroupSchedule = async (id, week = null, month = null) => {
  try {
    let url = `${API_BASE}/groups/${id}/schedule?`;
    const params = [];
    
    if (week) params.push(`week=${week}`);
    if (month) params.push(`month=${month}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching group schedule:', error);
    throw error;
  }
};

// 7. Guruh statistikasini olish
const getGroupStatistics = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/groups/${id}/statistics`);
    return response.data;
  } catch (error) {
    console.error('Error fetching group statistics:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useGroups = (filters = {}) => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGroups = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/groups?${params}`);
      setGroups(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createGroup = async (groupData) => {
    try {
      const response = await axios.post('http://localhost:5000/groups', groupData);
      await fetchGroups(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateGroup = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/groups/${id}`, updateData);
      await fetchGroups(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteGroup = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/groups/${id}`);
      await fetchGroups(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchGroups();
  }, [JSON.stringify(filters)]);

  return {
    groups,
    loading,
    error,
    refetch: fetchGroups,
    createGroup,
    updateGroup,
    deleteGroup
  };
};

// Group schedule hook
const useGroupSchedule = (groupId) => {
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSchedule = async (week = null, month = null) => {
    if (!groupId) return;
    
    setLoading(true);
    try {
      let url = `http://localhost:5000/groups/${groupId}/schedule?`;
      const params = [];
      
      if (week) params.push(`week=${week}`);
      if (month) params.push(`month=${month}`);
      
      url += params.join('&');
      
      const response = await axios.get(url);
      setSchedule(response.data);
    } catch (error) {
      console.error('Error fetching schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  return { schedule, loading, fetchSchedule };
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
    "days must contain at least one day",
    "end_date must be after start_date"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Group not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Teacher already has a group at this time",
  "error": "Conflict"
}
```

---

## 🎯 GROUPS API Xususiyatlar

### ✅ Relationships
- **Branch**: Har bir guruh bitta filialga tegishli
- **Course**: Har bir guruh bitta kursga tegishli
- **Room**: Har bir guruh bitta xonaga tegishli
- **Teacher**: Har bir guruh bitta o'qituvchiga tegishli
- **StudentGroups**: Guruhda bir nechta talaba bo'lishi mumkin
- **Attendances**: StudentGroups orqali davomat yozuvlari

### ✅ Business Rules
- Guruh nomi filial ichida unique bo'lishi kerak
- O'qituvchi bir vaqtda bir nechta guruhda bo'la olmaydi
- Xona bir vaqtda bir nechta guruh uchun ishlatila olmaydi
- Days array bo'sh bo'lmasligi kerak
- End date start date dan keyin bo'lishi kerak
- Status enum: ACTIVE, INACTIVE, COMPLETED, CANCELLED

### ✅ Features
- Multiple filtering options
- Schedule management
- Statistics endpoint
- Time conflict checking
- Student count tracking
- Attendance integration
- Advanced search capabilities

**Swagger Documentation**: http://localhost:5000/api/docs#/groups

Bu to'liq GROUPS API dokumentatsiya! 👥✨