# 🏪 BRANCHES API - To'liq Dokumentatsiya

## Base Information
- **Base URL**: `http://localhost:5000/branches`
- **Model Fields**: `id`, `name`, `region`, `district`, `address`, `phone`, `status`, `center_id`, `createdAt`, `updatedAt`

---

## 📋 1. POST /branches - Yangi filial yaratish

**Endpoint:** `POST /branches`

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

**Response (201 - Success):**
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
  "center": {
    "id": 1,
    "name": "IT Education Center",
    "region": "Toshkent",
    "email": "info@itcenter.uz"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T14:30:00.000Z"
}
```

**Validation Rules:**
- `name`: Required, string, min 1 character
- `region`: Required, string, min 1 character
- `district`: Required, string, min 1 character
- `address`: Required, string, min 1 character
- `phone`: Required, string, format: +998XXXXXXXXX
- `status`: Required, enum: ACTIVE, INACTIVE
- `center_id`: Required, integer, must exist in database

---

## 📋 2. GET /branches - Barcha filiallarni olish

**Endpoint:** `GET /branches`

**Query Parameters:**
- `center_id` (optional): Markaz ID bo'yicha filter
- `region` (optional): Region bo'yicha filter
- `status` (optional): Status bo'yicha filter (ACTIVE, INACTIVE)
- `page` (optional): Sahifa raqami (default: 1)
- `limit` (optional): Har sahifadagi elementlar soni (default: 10)
- `sortBy` (optional): Field nomi (name, region, createdAt)
- `sortOrder` (optional): asc yoki desc

**Examples:**
- `GET /branches` - Barcha filiallar
- `GET /branches?center_id=1` - 1-markaz filiallari
- `GET /branches?region=Toshkent&status=ACTIVE` - Toshkent aktiv filiallari
- `GET /branches?page=2&limit=5` - 2-sahifada 5 ta filial

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Chilonzor filiali",
    "region": "Toshkent",
    "district": "Chilonzor",
    "address": "Chilonzor 9-kvartal",
    "phone": "+998901234567",
    "status": "ACTIVE",
    "center_id": 1,
    "center": {
      "id": 1,
      "name": "IT Education Center",
      "region": "Toshkent"
    },
    "rooms": [
      {
        "id": 1,
        "name": "A-101",
        "capacity": 25
      }
    ],
    "courses": [
      {
        "id": 1,
        "name": "Frontend Development",
        "status": "ACTIVE"
      }
    ],
    "createdAt": "2025-10-24T14:30:00.000Z",
    "updatedAt": "2025-10-24T14:30:00.000Z"
  }
]
```

---

## 📋 3. GET /branches/:id - Filialni ID bo'yicha olish

**Endpoint:** `GET /branches/:id`

**Path Parameters:**
- `id`: Filial ID (integer)

**Response (200):**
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
  "center": {
    "id": 1,
    "name": "IT Education Center",
    "region": "Toshkent",
    "address": "Chilonzor tumani, Bunyodkor ko'chasi",
    "email": "info@itcenter.uz"
  },
  "rooms": [
    {
      "id": 1,
      "name": "A-101",
      "capacity": 25,
      "groups": [
        {
          "id": 1,
          "name": "Frontend-01",
          "status": "ACTIVE"
        }
      ]
    }
  ],
  "courses": [
    {
      "id": 1,
      "name": "Frontend Development",
      "status": "ACTIVE",
      "price": 1500000,
      "duration_months": 6
    }
  ],
  "teachers": [
    {
      "id": 1,
      "fullname": "Davronov Azizbek",
      "status": "ACTIVE"
    }
  ],
  "groups": [
    {
      "id": 1,
      "name": "Frontend-01",
      "status": "ACTIVE",
      "course": {
        "id": 1,
        "name": "Frontend Development"
      }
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
  "message": "Branch not found",
  "error": "Not Found"
}
```

---

## 📋 4. PATCH /branches/:id - Filialni yangilash

**Endpoint:** `PATCH /branches/:id`

**Path Parameters:**
- `id`: Filial ID (integer)

**Request Body (Partial Update):**
```json
{
  "name": "Chilonzor filiali (Yangilangan)",
  "status": "INACTIVE",
  "phone": "+998909876543"
}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Chilonzor filiali (Yangilangan)",
  "region": "Toshkent",
  "district": "Chilonzor",
  "address": "Chilonzor 9-kvartal",
  "phone": "+998909876543",
  "status": "INACTIVE",
  "center_id": 1,
  "center": {
    "id": 1,
    "name": "IT Education Center"
  },
  "createdAt": "2025-10-24T14:30:00.000Z",
  "updatedAt": "2025-10-24T15:45:00.000Z"
}
```

**Validation Rules:**
- `name` (optional): String, min 1 character
- `region` (optional): String, min 1 character
- `district` (optional): String, min 1 character
- `address` (optional): String, min 1 character
- `phone` (optional): String, format: +998XXXXXXXXX
- `status` (optional): Enum: ACTIVE, INACTIVE
- `center_id` (optional): Integer, must exist in database

---

## 📋 5. DELETE /branches/:id - Filialni o'chirish

**Endpoint:** `DELETE /branches/:id`

**Path Parameters:**
- `id`: Filial ID (integer)

**Response (200):**
```json
{
  "id": 1,
  "name": "Chilonzor filiali",
  "deleted": true,
  "message": "Branch deleted successfully"
}
```

**Response (400 - Bad Request):**
```json
{
  "statusCode": 400,
  "message": "Cannot delete branch with active rooms or courses",
  "error": "Bad Request"
}
```

---

## 🔧 Frontend Integration Examples

### JavaScript/Axios

```javascript
// Base URL
const API_BASE = 'http://localhost:5000';

// 1. Barcha filiallarni olish
const getBranches = async (centerId = null, region = null, status = null) => {
  try {
    let url = `${API_BASE}/branches?`;
    const params = [];
    
    if (centerId) params.push(`center_id=${centerId}`);
    if (region) params.push(`region=${region}`);
    if (status) params.push(`status=${status}`);
    
    url += params.join('&');
    
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching branches:', error);
    throw error;
  }
};

// 2. Yangi filial yaratish
const createBranch = async (branchData) => {
  try {
    const response = await axios.post(`${API_BASE}/branches`, {
      name: branchData.name,
      region: branchData.region,
      district: branchData.district,
      address: branchData.address,
      phone: branchData.phone,
      status: branchData.status,
      center_id: branchData.center_id
    });
    return response.data;
  } catch (error) {
    console.error('Error creating branch:', error);
    throw error;
  }
};

// 3. Filialni ID bo'yicha olish
const getBranchById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/branches/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching branch:', error);
    throw error;
  }
};

// 4. Filialni yangilash
const updateBranch = async (id, updateData) => {
  try {
    const response = await axios.patch(`${API_BASE}/branches/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Error updating branch:', error);
    throw error;
  }
};

// 5. Filialni o'chirish
const deleteBranch = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE}/branches/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting branch:', error);
    throw error;
  }
};

// 6. Markaz bo'yicha filiallar
const getBranchesByCenter = async (centerId) => {
  try {
    const response = await axios.get(`${API_BASE}/branches?center_id=${centerId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching center branches:', error);
    throw error;
  }
};
```

### React Hook

```javascript
import { useState, useEffect } from 'react';
import axios from 'axios';

const useBranches = (centerId = null, region = null, status = null) => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBranches = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let url = 'http://localhost:5000/branches?';
      const params = [];
      
      if (centerId) params.push(`center_id=${centerId}`);
      if (region) params.push(`region=${region}`);
      if (status) params.push(`status=${status}`);
      
      url += params.join('&');
      
      const response = await axios.get(url);
      setBranches(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createBranch = async (branchData) => {
    try {
      const response = await axios.post('http://localhost:5000/branches', branchData);
      await fetchBranches(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateBranch = async (id, updateData) => {
    try {
      const response = await axios.patch(`http://localhost:5000/branches/${id}`, updateData);
      await fetchBranches(); // Refresh list
      return response.data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteBranch = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/branches/${id}`);
      await fetchBranches(); // Refresh list
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchBranches();
  }, [centerId, region, status]);

  return {
    branches,
    loading,
    error,
    refetch: fetchBranches,
    createBranch,
    updateBranch,
    deleteBranch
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
    "status must be one of the following values: ACTIVE, INACTIVE",
    "center_id must be a number"
  ],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Branch not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Branch name already exists in this center",
  "error": "Conflict"
}
```

---

## 🎯 BRANCHES API Xususiyatlar

### ✅ Relationships
- **Center**: Har bir filial bitta markazga tegishli
- **Rooms**: Filialda bir nechta xona bo'lishi mumkin
- **Courses**: Filialda bir nechta kurs bo'lishi mumkin
- **Teachers**: Filialda bir nechta o'qituvchi bo'lishi mumkin
- **Groups**: Filialda bir nechta guruh bo'lishi mumkin

### ✅ Business Rules
- Filial nomi markaz ichida unique bo'lishi kerak
- Status enum: ACTIVE, INACTIVE
- Phone format: +998XXXXXXXXX
- Aktiv xona yoki kurslari bo'lgan filialni o'chirib bo'lmaydi

### ✅ Features
- Filter by center, region, status
- Pagination support
- Sorting by multiple fields
- Detailed relationships included
- Status management

**Swagger Documentation**: http://localhost:5000/api/docs#/branches

Bu to'liq BRANCHES API dokumentatsiya! 🏪✨