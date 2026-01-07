# 🔌 Backend API Specification for CKD Risk Assessment App

## Overview

This document specifies the REST API endpoints required by the CKD Risk Assessment mobile application.

**Base URL**: `http://YOUR_SERVER:8000/api`

**Content-Type**: `application/json`

**Authentication**: Bearer Token (JWT)

---

## 📋 API Endpoints

### 1. User Authentication

#### 1.1 Register User

**Endpoint**: `POST /auth/register`

**Description**: Create a new user account

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123",
  "age": 45
}
```

**Success Response** (201 Created):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user123",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "age": 45,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "Email already exists"
}
```

---

#### 1.2 Login User

**Endpoint**: `POST /auth/login`

**Description**: Authenticate user and get access token

**Request Body**:
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user123",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "age": 45
    }
  }
}
```

**Error Response** (401 Unauthorized):
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

---

### 2. CKD Prediction

#### 2.1 Get CKD Prediction (MAIN ENDPOINT)

**Endpoint**: `POST /predict`

**Description**: Analyze clinical parameters and return CKD stage prediction with SHAP explanations

**Request Headers**:
```
Content-Type: application/json
Authorization: Bearer {token}  (optional for guest users)
```

**Request Body**:
```json
{
  "age": 58,
  "gender": "Male",
  "blood_pressure": 145,
  "serum_creatinine": 2.5,
  "blood_urea": 48,
  "blood_glucose": 125,
  "albumin": 3.4,
  "hemoglobin": 12.0
}
```

**Field Validation**:
| Field | Type | Min | Max | Unit |
|-------|------|-----|-----|------|
| age | number | 1 | 120 | years |
| gender | string | - | - | "Male"/"Female"/"Other" |
| blood_pressure | number | 60 | 250 | mmHg |
| serum_creatinine | number | 0.5 | 15 | mg/dL |
| blood_urea | number | 5 | 200 | mg/dL |
| blood_glucose | number | 50 | 500 | mg/dL |
| albumin | number | 1 | 6 | g/dL |
| hemoglobin | number | 5 | 20 | g/dL |

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "stage": 3,
    "riskScore": 65,
    "confidence": 0.85,
    "shapSummary": [
      {
        "feature": "Serum Creatinine",
        "impact": 0.45,
        "value": 2.5,
        "description": "High creatinine increases CKD risk"
      },
      {
        "feature": "Blood Pressure",
        "impact": 0.25,
        "value": 145,
        "description": "Elevated blood pressure contributes to risk"
      },
      {
        "feature": "Blood Urea",
        "impact": 0.15,
        "value": 48,
        "description": "Elevated urea level"
      },
      {
        "feature": "Hemoglobin",
        "impact": -0.10,
        "value": 12.0,
        "description": "Normal hemoglobin reduces risk slightly"
      },
      {
        "feature": "Albumin",
        "impact": -0.05,
        "value": 3.4,
        "description": "Normal albumin level"
      }
    ],
    "recommendation": "Consult a nephrologist. Stage 3 CKD requires medical supervision.",
    "timestamp": "2024-01-15T10:45:30Z"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "Invalid input parameters",
  "details": {
    "serum_creatinine": "Value must be between 0.5 and 15"
  }
}
```

**Error Response** (500 Internal Server Error):
```json
{
  "success": false,
  "error": "Prediction model error",
  "message": "Unable to generate prediction at this time"
}
```

---

### 3. Prediction History (Optional)

#### 3.1 Get User's Prediction History

**Endpoint**: `GET /history`

**Description**: Retrieve user's past predictions

**Request Headers**:
```
Authorization: Bearer {token}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "pred123",
      "stage": 3,
      "riskScore": 65,
      "timestamp": "2024-01-15T10:45:30Z",
      "inputs": {
        "age": 58,
        "gender": "Male",
        "blood_pressure": 145,
        "serum_creatinine": 2.5,
        "blood_urea": 48,
        "blood_glucose": 125,
        "albumin": 3.4,
        "hemoglobin": 12.0
      }
    },
    {
      "id": "pred122",
      "stage": 2,
      "riskScore": 40,
      "timestamp": "2024-01-10T09:30:00Z",
      "inputs": { /* ... */ }
    }
  ],
  "total": 2
}
```

---

## 🤖 ML Model Requirements

### XGBoost Model Specifications

**Model Type**: XGBoost Classifier

**Input Features** (8):
1. age (numeric)
2. gender (categorical: encoded as 0/1/2)
3. blood_pressure (numeric)
4. serum_creatinine (numeric)
5. blood_urea (numeric)
6. blood_glucose (numeric)
7. albumin (numeric)
8. hemoglobin (numeric)

**Output**:
- **stage**: Integer (1-5) representing CKD stage
- **riskScore**: Float (0-100) representing risk percentage

**Feature Preprocessing**:
```python
# Gender encoding
gender_map = {"Male": 0, "Female": 1, "Other": 2}

# Normalization (if required by your model)
# StandardScaler or MinMaxScaler
```

---

### SHAP Integration

**Library**: `shap` (Python)

**Implementation Example**:
```python
import shap

# Create explainer
explainer = shap.TreeExplainer(xgboost_model)

# Get SHAP values
shap_values = explainer.shap_values(input_data)

# Format for API response
shap_summary = [
    {
        "feature": feature_names[i],
        "impact": float(shap_values[0][i]),
        "value": float(input_data[i])
    }
    for i in range(len(feature_names))
]

# Sort by absolute impact
shap_summary.sort(key=lambda x: abs(x['impact']), reverse=True)
```

---

## 🔒 Security Requirements

### Authentication
- Use JWT tokens with expiration
- Token should be included in `Authorization: Bearer {token}` header
- Tokens expire after 7 days (configurable)

### Data Validation
- Validate all input parameters
- Sanitize inputs to prevent injection attacks
- Return clear error messages

### HTTPS
- Use HTTPS in production
- No sensitive data in URL parameters

---

## 🧪 Testing Endpoints

### Sample cURL Commands

**Register**:
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "age": 45
  }'
```

**Login**:
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }'
```

**Predict**:
```bash
curl -X POST http://localhost:8000/api/predict \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "age": 58,
    "gender": "Male",
    "blood_pressure": 145,
    "serum_creatinine": 2.5,
    "blood_urea": 48,
    "blood_glucose": 125,
    "albumin": 3.4,
    "hemoglobin": 12.0
  }'
```

---

## 📊 Expected Model Performance

### Minimum Requirements
- **Accuracy**: > 85%
- **Precision**: > 80%
- **Recall**: > 80%
- **F1 Score**: > 0.82

### Response Time
- Prediction endpoint: < 2 seconds
- Auth endpoints: < 1 second

---

## 🐛 Error Codes

| HTTP Code | Meaning | Example |
|-----------|---------|---------|
| 200 | Success | Prediction generated |
| 201 | Created | User registered |
| 400 | Bad Request | Invalid input parameters |
| 401 | Unauthorized | Invalid or missing token |
| 404 | Not Found | User not found |
| 500 | Server Error | Model prediction failed |

---

## 🔄 CORS Configuration

For development, allow requests from:
```
http://localhost:8081  (React Native Metro bundler)
http://10.0.2.2:8081   (Android emulator)
```

For production:
```
https://your-app-domain.com
```

---

## 📝 Implementation Checklist

Backend team should implement:

- [ ] User registration with password hashing
- [ ] User login with JWT token generation
- [ ] Token validation middleware
- [ ] XGBoost model loading
- [ ] Prediction endpoint with input validation
- [ ] SHAP value calculation
- [ ] Error handling and logging
- [ ] CORS configuration
- [ ] (Optional) Prediction history storage
- [ ] (Optional) User profile endpoints

---

## 🚀 Deployment Notes

### Environment Variables
```env
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
MODEL_PATH=/path/to/xgboost_model.pkl
PORT=8000
```

### Server Requirements
- Python 3.8+
- FastAPI / Flask
- XGBoost
- SHAP
- PostgreSQL (optional)
- 2GB+ RAM

---

## 📞 Communication

**Mobile App → Backend**:
- All dates in ISO 8601 format
- All numeric values as numbers (not strings)
- Gender as exact string: "Male", "Female", or "Other"

**Backend → Mobile App**:
- Always return `success` boolean
- Include error messages in `error` field
- SHAP values sorted by absolute impact
- Stage as integer 1-5
- Risk score as 0-100

---

## ✅ Testing Checklist

Test these scenarios:

- [ ] Register new user
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Predict with valid inputs
- [ ] Predict with out-of-range values
- [ ] Predict without authentication (guest mode)
- [ ] Get prediction history
- [ ] Handle model errors gracefully

---

**Ready for integration! Share this spec with your backend team.** 🎉
