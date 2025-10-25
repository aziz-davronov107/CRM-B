# 🏠 ROOMS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/rooms`
- **Model Fields**: `id`, `branch_id`, `name`, `capacity`, `createdAt`, `updatedAt`

---

## 📋 1. POST /rooms - Yangi xona yaratish

**Endpoint:** `POST /rooms`

**Request Body:**
```json
{
  "branch_id": 1,
  "name": "A-101",
  "capacity": 25
}
```

**Response (201 - Success):**
```json
{
  "id": 1,
  "branch_id": 1,
  "name": "A-101",
  "capacity": 25,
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
- `branch_id`: Required, integer, must exist in database
- `name`: Required, string, min 1 character
- `capacity`: Required, integer, min 1

---

## 📋 2. GET /rooms - Barcha xonalarni olish

**Endpoint:** `GET /rooms`

**Query Parameters:**
- `branch_id` (optional): Filial ID bo'yicha filter
- `capacity_min` (optional): Minimal sig'im
- `capacity_max` (optional): Maksimal sig'im
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, capacity, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /rooms` - Barcha xonalar
- `GET /rooms?branch_id=1` - 1-filial xonalari
- `GET /rooms?capacity_min=20&capacity_max=30` - 20-30 sig'imli xonalar
- `GET /rooms?sortBy=capacity&sortOrder=desc` - Sig'im bo'yicha kamayuvchi

**Response (200):**
```json
[
  {
    "id": 1,
    "branch_id": 1,
    "name": "A-101",
    "capacity": 25,
    "branch": {
      "id": 1,
      "name": "Chilonzor filiali",
      "region": "Toshkent",
      "center": {
        "id": 1,
        "name": "IT Education Center"
      }
    },
    "groups": [
      {
        "id": 1,
        "name": "Frontend-01",
        "status": "ACTIVE",
        "days": ["MONDAY", "WEDNESDAY", "FRIDAY"]
      }
    ],
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /rooms/:id - Xonani ID bo'yicha olish

**Endpoint:** `GET /rooms/:id`

**Path Parameters:**
- `id`: Xona ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "branch_id": 1,
  "name": "A-101",
  "capacity": 25,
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
        "duration_months": 6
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
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Response (404 - Not Found):**
```json
{
  "statusCode": 404,
  "message": "Room not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /rooms/:id - Xonani yangilash

**Endpoint:** `PATCH /rooms/:id`

**Path Parameters:**
- `id`: Xona ID (integer)

**Request Body (Partial Update):**
```json
{
  "name": "A-102 (Yangilangan)",
  "capacity": 30
}
```

**Response (200):**
```json
{
  "id": 1,
  "branch_id": 1,
  "name": "A-102 (Yangilangan)",
  "capacity": 30,
  "branch": {
    "id": 1,
    "name": "Chilonzor filiali"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `branch_id` (optional): Integer, must exist in database
- `name` (optional): String, min 1 character
- `capacity` (optional): Integer, min 1

---

## 📋 5. DELETE /rooms/:id - Xonani o'chirish

**Endpoint:** `DELETE /rooms/:id`

**Path Parameters:**
- `id`: Xona ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "A-101",
  "deleted": true,
  "message": "Room deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete room with active groups",
  "error": "Bad Request"
}
```

---

## 📋 6. GET /rooms/availability/:id - Xona bandligi tekshirish

**Endpoint:** `GET /rooms/availability/:id`

**Path Parameters:**
- `id`: Xona ID (integer)

**Query Parameters:**
- `date` (optional): Kun (YYYY-MM-DD format)

**Response (200):**
```json
{
  "room": {
    "id": 1,
    "name": "A-101",
    "capacity": 25
  },
  "date": "2025-10-24",
  "schedule": [
    {
      "time": "09:00-11:00",
      "group": {
        "id": 1,
        "name": "Frontend-01",
        "course": "Frontend Development"
      },
      "available": false
    },
    {
      "time": "11:00-13:00",
      "group": null,
      "available": true
    },
    {
      "time": "14:00-16:00",
      "group": {
        "id": 2,
        "name": "Backend-01",
        "course": "Backend Development"
      },
      "available": false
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

// 1. Barcha xonalarni olish
const getRooms = async (branchId = null, capacityMin = null, capacityMax = null) => {
  try {
    let url = `${API_BASE}/rooms?`;
    const params = [];
    
    if (branchId) params.push(`branch_id=${branchId}`);
    if (capacityMin) params.push(`capacity_min=${capacityMin}`);
    if (capacityMax) params.push(`capacity_max=${capacityMax}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
};

// 2. Yangi xona yaratish
const createRoom = async (roomData) => {
  try {
    const response = await axios.post(`${API_BASE}/rooms`, {
      branch_id: roomData.branch_id,
      name: roomData.name,
      capacity: roomData.capacity
    });
    return response.data;
  } catch (error) {
    console.error('Error creating room:', error);
    throw error;
  }
};

// 3. Xonani ID bo'yicha olish
const getRoomById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/rooms/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching room:', error);
    throw error;
  }
};

// 4. Xonani yangilash
const updateRoom = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/rooms/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating room:', error);
    throw error;
  }
};

// 5. Xonani o'chirish
const deleteRoom = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/rooms/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting room:', error);
    throw error;
  }
};

// 6. Xona bandligini tekshirish
const checkRoomAvailability = async (id, date = null) => {
  try {
    let url = `${API_BASE}/rooms/availability/${id}`;
    if (date) url += `?date=${date}`;
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error checking room availability:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useRooms = (branchId = null) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRooms = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let url = 'http://localhost:5000/rooms';
      if (branchId) url += `?branch_id=${branchId}`;
      
      const response = await axios.get(url);
      setRooms(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createRoom = async (roomData) => {
    try {
      const response = await axios.post('http://localhost:5000/rooms', roomData);
      await fetchRooms(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateRoom = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/rooms/${id}`, updateData);
      await fetchRooms(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteRoom = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/rooms/${id}`);
      await fetchRooms(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [branchId]);

  return {
    rooms,
    loading,
    error,
    refetch: fetchRooms,
    createRoom,
    updateRoom,
    deleteRoom
  };
};

// Room availability hook
const useRoomAvailability = (roomId) => {
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkAvailability = async (date = null) => {
    setLoading(true);
    try {
      let url = `http://localhost:5000/rooms/availability/${roomId}`;
      if (date) url += `?date=${date}`;
      
      const response = await axios.get(url);
      setAvailability(response.data);
    } catch (error) {
      console.error('Error checking availability:', error);
    } finally {
      setLoading(false);
    }
  };

  return { availability, loading, checkAvailability };
};
```

---

## 🛡️ Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": [
    "branch_id must be a number",
    "name should not be empty",
    "capacity must be a positive number"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Room not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Room name already exists in this branch",
  "error": "Conflict"
}
```

---

## 🎯 ROOMS API Xususiyatlar

### ✅ Relationships
- **Branch**: Har bir xona bitta filialga tegishli
- **Groups**: Xonada bir nechta guruh bo'lishi mumkin
- **Center**: Branch orqali markazga bog'langan

### ✅ Business Rules
- Xona nomi filial ichida unique bo'lishi kerak
- Sig'im kamida 1 bo'lishi kerak
- Aktiv guruhlari bo'lgan xonani o'chirib bo'lmaydi

### ✅ Features
- Filter by branch, capacity range
- Pagination support
- Sorting by multiple fields
- Room availability checking
- Detailed relationships included
- Schedule management

**Swagger Documentation**: http://localhost:5000/api/docs#/rooms

Bu to'liq ROOMS API dokumentatsiya! 🏠✨ф