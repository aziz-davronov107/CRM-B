# 📅 ATTENDANCES API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/attendances`
- **Model Fields**: `id`, `student_group_id`, `date`, `status`, `note`, `createdAt`, `updatedAt`

---

## 📋 1. POST /attendances - Yangi davomat yaratish

**Endpoint:** `POST /attendances`

**Request Body:**
```json
{
  "student_group_id": 1,
  "date": "2025-10-24",
  "status": "PRESENT",
  "note": "Vaqtida keldi"
}
```

**Response (201 - Success):**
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
      "fullname": "Ali Valiyev",
      "email": "ali.valiyev@example.com",
      "phone": "+998901111111"
    },
    "group": {
      "id": 1,
      "name": "Frontend-01",
      "status": "ACTIVE",
      "course": {
        "id": 1,
        "name": "Frontend Development"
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
    }
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `student_group_id`: Required, integer, must exist in database
- `date`: Required, valid date (YYYY-MM-DD format)
- `status`: Required, enum: PRESENT, ABSENT, LATE, EXCUSED
- `note`: Optional, string

---

## 📋 2. GET /attendances - Barcha davomat yozuvlarini olish

**Endpoint:** `GET /attendances`

**Query Parameters:**
- `student_group_id` (optional): Talaba-guruh ID bo'yicha filter
- `student_id` (optional): Talaba ID bo'yicha filter
- `group_id` (optional): Guruh ID bo'yicha filter
- `branch_id` (optional): Filial ID bo'yicha filter
- `course_id` (optional): Kurs ID bo'yicha filter
- `teacher_id` (optional): O'qituvchi ID bo'yicha filter
- `status` (optional): Status bo'yicha filter (PRESENT, ABSENT, LATE, EXCUSED)
- `date` (optional): Kun bo'yicha filter (YYYY-MM-DD format)
- `date_from` (optional): Sanadan boshlab (YYYY-MM-DD format)
- `date_to` (optional): Sanagacha (YYYY-MM-DD format)
- `month` (optional): Oy bo'yicha filter (YYYY-MM format)
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (date, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /attendances` - Barcha davomat yozuvlari
- `GET /attendances?student_group_id=1` - Bitta talaba-guruh davomati
- `GET /attendances?date=2025-10-24` - Bitta kun davomati
- `GET /attendances?group_id=1&status=ABSENT` - Guruh kelmagan talabalari
- `GET /attendances?month=2025-10` - Oktyabr oyi davomati

**Response (200):**
```json
[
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
        "fullname": "Ali Valiyev",
        "email": "ali.valiyev@example.com",
        "phone": "+998901111111"
      },
      "group": {
        "id": 1,
        "name": "Frontend-01",
        "course": {
          "id": 1,
          "name": "Frontend Development"
        },
        "teacher": {
          "id": 1,
          "fullname": "Davronov Azizbek"
        },
        "branch": {
          "id": 1,
          "name": "Chilonzor filiali"
        }
      }
    },
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /attendances/:id - Davomat yozuvini ID bo'yicha olish

**Endpoint:** `GET /attendances/:id`

**Path Parameters:**
- `id`: Davomat yozuvi ID (integer)

**Response (200):**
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
      "fullname": "Ali Valiyev",
      "email": "ali.valiyev@example.com",
      "phone": "+998901111111",
      "gender": "MALE",
      "birthday": "2000-03-20T00:00:00.000Z",
      "status": "ACTIVE"
    },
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
    }
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Attendance record not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /attendances/:id - Davomat yozuvini yangilash

**Endpoint:** `PATCH /attendances/:id`

**Path Parameters:**
- `id`: Davomat yozuvi ID (integer)

**Request Body (Partial Update):**
```json
{
  "status": "LATE",
  "note": "15 daqiqa kech keldi"
}
```

**Response (200):**
```json
{
  "id": 1,
  "student_group_id": 1,
  "date": "2025-10-24T00:00:00.000Z",
  "status": "LATE",
  "note": "15 daqiqa kech keldi",
  "studentGroup": {
    "id": 1,
    "student": {
      "id": 1,
      "fullname": "Ali Valiyev"
    },
    "group": {
      "id": 1,
      "name": "Frontend-01"
    }
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `student_group_id` (optional): Integer, must exist in database
- `date` (optional): Valid date (YYYY-MM-DD format)
- `status` (optional): Enum: PRESENT, ABSENT, LATE, EXCUSED
- `note` (optional): String

---

## 📋 5. DELETE /attendances/:id - Davomat yozuvini o'chirish

**Endpoint:** `DELETE /attendances/:id`

**Path Parameters:**
- `id`: Davomat yozuvi ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "student": "Ali Valiyev",
  "group": "Frontend-01",
  "date": "2025-10-24",
  "deleted": true,
  "message": "Attendance record deleted successfully"
}
```

---

## 📋 6. GET /attendances/stats/:studentGroupId - Davomat statistikasi

**Endpoint:** `GET /attendances/stats/:studentGroupId`

**Path Parameters:**
- `studentGroupId`: Talaba-guruh ID (integer)

**Query Parameters:**
- `date_from` (optional): Sanadan boshlab (YYYY-MM-DD format)
- `date_to` (optional): Sanagacha (YYYY-MM-DD format)
- `month` (optional): Oy bo'yicha filter (YYYY-MM format)

**Response (200):**
```json
{
  "studentGroup": {
    "id": 1,
    "student": {
      "id": 1,
      "fullname": "Ali Valiyev"
    },
    "group": {
      "id": 1,
      "name": "Frontend-01",
      "course": "Frontend Development"
    }
  },
  "period": {
    "from": "2025-10-01",
    "to": "2025-10-24"
  },
  "total": 30,
  "present": 25,
  "absent": 3,
  "late": 2,
  "excused": 0,
  "attendanceRate": "90.00%",
  "lateRate": "6.67%",
  "absentRate": "10.00%",
  "statusBreakdown": {
    "PRESENT": {
      "count": 25,
      "percentage": "83.33%"
    },
    "ABSENT": {
      "count": 3,
      "percentage": "10.00%"
    },
    "LATE": {
      "count": 2,
      "percentage": "6.67%"
    },
    "EXCUSED": {
      "count": 0,
      "percentage": "0.00%"
    }
  },
  "weeklyStats": [
    {
      "week": "2025-10-21",
      "present": 3,
      "absent": 0,
      "late": 0,
      "rate": "100.00%"
    }
  ]
}
```

---

## 📋 7. POST /attendances/bulk-create - Ko'p davomat yaratish

**Endpoint:** `POST /attendances/bulk-create`

**Request Body:**
```json
{
  "date": "2025-10-24",
  "group_id": 1,
  "attendances": [
    {
      "student_group_id": 1,
      "status": "PRESENT",
      "note": "Vaqtida keldi"
    },
    {
      "student_group_id": 2,
      "status": "LATE",
      "note": "10 daqiqa kech keldi"
    },
    {
      "student_group_id": 3,
      "status": "ABSENT",
      "note": "Sababsiz kelmadi"
    }
  ]
}
```

**Response (201):**
```json
{
  "date": "2025-10-24",
  "group": {
    "id": 1,
    "name": "Frontend-01"
  },
  "successful": [
    {
      "id": 1,
      "student_group_id": 1,
      "student_name": "Ali Valiyev",
      "status": "PRESENT"
    },
    {
      "id": 2,
      "student_group_id": 2,
      "student_name": "Vali Aliyev",
      "status": "LATE"
    }
  ],
  "failed": [
    {
      "student_group_id": 3,
      "student_name": "Anvar Karimov",
      "reason": "Attendance already exists for this date"
    }
  ],
  "summary": {
    "total": 3,
    "successful": 2,
    "failed": 1,
    "presentCount": 1,
    "absentCount": 0,
    "lateCount": 1,
    "excusedCount": 0
  }
}
```

---

## 📋 8. GET /attendances/group/:groupId/daily - Guruh kunlik davomati

**Endpoint:** `GET /attendances/group/:groupId/daily`

**Path Parameters:**
- `groupId`: Guruh ID (integer)

**Query Parameters:**
- `date` (optional): Kun (YYYY-MM-DD format, default: bugun)

**Response (200):**
```json
{
  "group": {
    "id": 1,
    "name": "Frontend-01",
    "course": "Frontend Development",
    "teacher": "Davronov Azizbek"
  },
  "date": "2025-10-24",
  "totalStudents": 15,
  "attendanceRecords": [
    {
      "id": 1,
      "student": {
        "id": 1,
        "fullname": "Ali Valiyev",
        "phone": "+998901111111"
      },
      "status": "PRESENT",
      "note": "Vaqtida keldi",
      "markedAt": "2025-10-24T09:05:00.000Z"
    },
    {
      "id": 2,
      "student": {
        "id": 2,
        "fullname": "Vali Aliyev",
        "phone": "+998902222222"
      },
      "status": "LATE",
      "note": "10 daqiqa kech keldi",
      "markedAt": "2025-10-24T09:15:00.000Z"
    }
  ],
  "summary": {
    "present": 12,
    "absent": 2,
    "late": 1,
    "excused": 0,
    "attendanceRate": "86.67%"
  }
}
```

---

## 📋 9. GET /attendances/reports/monthly - Oylik davomat hisoboti

**Endpoint:** `GET /attendances/reports/monthly`

**Query Parameters:**
- `month` (required): Oy (YYYY-MM format)
- `branch_id` (optional): Filial ID bo'yicha filter
- `group_id` (optional): Guruh ID bo'yicha filter
- `course_id` (optional): Kurs ID bo'yicha filter

**Response (200):**
```json
{
  "period": {
    "month": "2025-10",
    "startDate": "2025-10-01",
    "endDate": "2025-10-31"
  },
  "filters": {
    "branch_id": 1,
    "branch_name": "Chilonzor filiali"
  },
  "totalStudents": 150,
  "totalClasses": 240,
  "overallStats": {
    "totalAttendances": 21600,
    "present": 18360,
    "absent": 2160,
    "late": 864,
    "excused": 216,
    "attendanceRate": "85.00%"
  },
  "groupStats": [
    {
      "group": {
        "id": 1,
        "name": "Frontend-01",
        "course": "Frontend Development"
      },
      "studentCount": 15,
      "totalClasses": 12,
      "present": 162,
      "absent": 18,
      "late": 10,
      "excused": 0,
      "attendanceRate": "90.00%"
    }
  ],
  "topPerformers": [
    {
      "student": "Ali Valiyev",
      "group": "Frontend-01",
      "rate": "100.00%"
    }
  ],
  "lowPerformers": [
    {
      "student": "Vali Aliyev",
      "group": "Backend-01",
      "rate": "60.00%"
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

// 1. Davomat yaratish
const createAttendance = async (studentGroupId, date, status, note = '') => {
  try {
    const response = await axios.post(`${API_BASE}/attendances`, {
      student_group_id: studentGroupId,
      date: date,
      status: status,
      note: note
    });
    return response.data;
  } catch (error) {
    console.error('Error creating attendance:', error);
    throw error;
  }
};

// 2. Davomat yozuvlarini olish
const getAttendances = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined) {
        params.append(key, filters[key]);
      }
    });
    
    const response = await axios.get(`${API_BASE}/attendances?${params}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching attendances:', error);
    throw error;
  }
};

// 3. Davomat statistikasini olish
const getAttendanceStats = async (studentGroupId, dateFrom = null, dateTo = null) => {
  try {
    let url = `${API_BASE}/attendances/stats/${studentGroupId}?`;
    const params = [];
    
    if (dateFrom) params.push(`date_from=${dateFrom}`);
    if (dateTo) params.push(`date_to=${dateTo}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching attendance stats:', error);
    throw error;
  }
};

// 4. Ko'p davomat yaratish
const bulkCreateAttendances = async (date, groupId, attendances) => {
  try {
    const response = await axios.post(`${API_BASE}/attendances/bulk-create`, {
      date: date,
      group_id: groupId,
      attendances: attendances
    });
    return response.data;
  } catch (error) {
    console.error('Error bulk creating attendances:', error);
    throw error;
  }
};

// 5. Guruh kunlik davomatini olish
const getDailyAttendance = async (groupId, date = null) => {
  try {
    let url = `${API_BASE}/attendances/group/${groupId}/daily`;
    if (date) url += `?date=${date}`;
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching daily attendance:', error);
    throw error;
  }
};

// 6. Oylik hisobotni olish
const getMonthlyReport = async (month, branchId = null) => {
  try {
    let url = `${API_BASE}/attendances/reports/monthly?month=${month}`;
    if (branchId) url += `&branch_id=${branchId}`;
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching monthly report:', error);
    throw error;
  }
};

// 7. Davomat yozuvini yangilash
const updateAttendance = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/attendances/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating attendance:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useAttendances = (filters = {}) => {
  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAttendances = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams();
      
      Object.keys(filters).forEach(key => {
        if (filters[key] !== null && filters[key] !== undefined) {
          params.append(key, filters[key]);
        }
      });
      
      const response = await axios.get(`http://localhost:5000/attendances?${params}`);
      setAttendances(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createAttendance = async (attendanceData) => {
    try {
      const response = await axios.post('http://localhost:5000/attendances', attendanceData);
      await fetchAttendances(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateAttendance = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/attendances/${id}`, updateData);
      await fetchAttendances(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteAttendance = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/attendances/${id}`);
      await fetchAttendances(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const bulkCreate = async (date, groupId, attendances) => {
    try {
      const response = await axios.post('http://localhost:5000/attendances/bulk-create', {
        date,
        group_id: groupId,
        attendances
      });
      await fetchAttendances(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchAttendances();
  }, [JSON.stringify(filters)]);

  return {
    attendances,
    loading,
    error,
    refetch: fetchAttendances,
    createAttendance,
    updateAttendance,
    deleteAttendance,
    bulkCreate
  };
};

// Daily attendance hook
const useDailyAttendance = (groupId) => {
  const [dailyAttendance, setDailyAttendance] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDailyAttendance = async (date = null) => {
    if (!groupId) return;
    
    setLoading(true);
    try {
      let url = `http://localhost:5000/attendances/group/${groupId}/daily`;
      if (date) url += `?date=${date}`;
      
      const response = await axios.get(url);
      setDailyAttendance(response.data);
    } catch (error) {
      console.error('Error fetching daily attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  return { dailyAttendance, loading, fetchDailyAttendance };
};
```

---

## 🛡️ Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": [
    "student_group_id must be a number",
    "date must be a valid date",
    "status must be one of the following values: PRESENT, ABSENT, LATE, EXCUSED"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Attendance record not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Attendance record already exists for this student and date",
  "error": "Conflict"
}
```

---

## 🎯 ATTENDANCES API Xususiyatlar

### ✅ Relationships
- **StudentGroup**: Har bir davomat yozuvi bitta talaba-guruh bog'lanishiga tegishli
- **Student**: StudentGroup orqali talabaga bog'langan
- **Group**: StudentGroup orqali guruhga bog'langan
- **Course/Teacher/Branch**: Group orqali bog'langan

### ✅ Business Rules
- Bir talaba uchun bir kunda bitta davomat yozuvi bo'lishi kerak
- Status enum: PRESENT, ABSENT, LATE, EXCUSED
- Kun format: YYYY-MM-DD
- Davomat faqat guruh dars kunlarida belgilanishi mumkin

### ✅ Features
- Bulk attendance creation
- Advanced filtering options
- Statistical analysis
- Daily and monthly reports
- Multiple time period support
- Performance tracking
- Export capabilities
- Real-time updates

**Swagger Documentation**: http://localhost:5000/api/docs#/attendances

Bu to'liq ATTENDANCES API dokumentatsiya! 📅✨