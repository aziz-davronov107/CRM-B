# 🏢 CENTERS API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/centers`
- **Model Fields**: `id`, `name`, `region`, `address`, `phone`, `email`, `createdAt`, `updatedAt`

---

## 📋 1. POST /centers - Yangi markaz yaratish

**Endpoint:** `POST /centers`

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

**Response (201 - Success):**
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

**Validation Rules:**
- `name`: Required, string, min 1 character
- `region`: Required, string, min 1 character
- `address`: Required, string, min 1 character
- `phone`: Required, string, format: +998XXXXXXXXX
- `email`: Required, valid email format

---

## 📋 2. GET /centers - Barcha markazlarni olish

**Endpoint:** `GET /centers`

**Query Parameters:**
- `region` (optional): Region bo'yicha filter
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, region, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /centers` - Barcha markazlar
- `GET /centers?region=Toshkent` - Toshkent markazlari
- `GET /centers?page=2&limit=5` - 2-sahifada 5 ta markaz
- `GET /centers?sortBy=name&sortOrder=asc` - Nom bo'yicha o'suvchi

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
    "branches": [
      {
        "id": 1,
        "name": "Chilonzor filiali",
        "region": "Toshkent",
        "status": "ACTIVE"
      }
    ],
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /centers/:id - Markazni ID bo'yicha olish

**Endpoint:** `GET /centers/:id`

**Path Parameters:**
- `id`: Markaz ID (integer)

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
      "region": "Toshkent",
      "district": "Chilonzor",
      "status": "ACTIVE",
      "rooms": [
        {
          "id": 1,
          "name": "A-101",
          "capacity": 25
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
  "message": "Center not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /centers/:id - Markazni yangilash

**Endpoint:** `PATCH /centers/:id`

**Path Parameters:**
- `id`: Markaz ID (integer)

**Request Body (Partial Update):**
```json
{
  "name": "Updated IT Center",
  "phone": "+998909876543",
  "email": "updated@itcenter.uz"
}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Updated IT Center",
  "region": "Toshkent",
  "address": "Chilonzor tumani, Bunyodkor ko'chasi",
  "phone": "+998909876543",
  "email": "updated@itcenter.uz",
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `name` (optional): String, min 1 character
- `region` (optional): String, min 1 character
- `address` (optional): String, min 1 character
- `phone` (optional): String, format: +998XXXXXXXXX
- `email` (optional): Valid email format

---

## 📋 5. DELETE /centers/:id - Markazni o'chirish

**Endpoint:** `DELETE /centers/:id`

**Path Parameters:**
- `id`: Markaz ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "IT Education Center",
  "deleted": true,
  "message": "Center deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete center with active branches",
  "error": "Bad Request"
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Barcha markazlarni olish
const getCenters = async (region = null, page = 1, limit = 10) => {
  try {
    let url = `${API_BASE}/centers?page=${page}&limit=${limit}`;
    if (region) url += `&region=${region}`;
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching centers:', error);
    throw error;
  }
};

// 2. Yangi markaz yaratish
const createCenter = async (centerData) => {
  try {
    const response = await axios.post(`${API_BASE}/centers`, {
      name: centerData.name,
      region: centerData.region,
      address: centerData.address,
      phone: centerData.phone,
      email: centerData.email
    });
    return response.data;
  } catch (error) {
    console.error('Error creating center:', error);
    throw error;
  }
};

// 3. Markazni ID bo'yicha olish
const getCenterById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/centers/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching center:', error);
    throw error;
  }
};

// 4. Markazni yangilash
const updateCenter = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/centers/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating center:', error);
    throw error;
  }
};

// 5. Markazni o'chirish
const deleteCenter = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/centers/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting center:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useCenters = (region = null) => {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCenters = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let url = 'http://localhost:5000/centers';
      if (region) url += `?region=${region}`;
      
      const response = await axios.get(url);
      setCenters(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createCenter = async (centerData) => {
    try {
      const response = await axios.post('http://localhost:5000/centers', centerData);
      await fetchCenters(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCenter = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/centers/${id}`, updateData);
      await fetchCenters(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteCenter = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/centers/${id}`);
      await fetchCenters(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchCenters();
  }, [region]);

  return {
    centers,
    loading,
    error,
    refetch: fetchCenters,
    createCenter,
    updateCenter,
    deleteCenter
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
    "name should not be empty",
    "email must be a valid email",
    "phone must match format +998XXXXXXXXX"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Center not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Center with this email already exists",
  "error": "Conflict"
}
```

---

## 🎯 CENTERS API Xususiyatlar

### ✅ Relationships
- **Branches**: Markazda bir nechta filial bo'lishi mumkin
- **Rooms**: Filiallar orqali xonalarga bog'langan
- **Courses**: Filiallar orqali kurslarga bog'langan

### ✅ Business Rules
- Email unique bo'lishi kerak
- Phone format: +998XXXXXXXXX
- Aktiv filiallari bo'lgan markazni o'chirib bo'lmaydi

### ✅ Features
- Filter by region
- Pagination support  
- Sorting by multiple fields
- Detailed relationships included
- Validation on all operations

**Swagger Documentation**: http://localhost:5000/api/docs#/centers

Bu to'liq CENTERS API dokumentatsiya! 🏢✨