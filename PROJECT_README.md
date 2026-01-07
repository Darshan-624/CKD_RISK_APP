# CKD Risk Assessment App

Mobile Application for Self-Assessment and Stage-wise Prediction of Chronic Kidney Disease (CKD) using Explainable AI

## 📋 Project Overview

This is a final-year engineering capstone project that provides a complete React Native CLI application for CKD risk assessment. The app uses XGBoost machine learning model predictions and SHAP (SHapley Additive exPlanations) for transparent, explainable AI insights.

## 🎯 Features

### ✅ Complete Functionality
- **User Authentication**: Login, Register with medical disclaimer consent
- **CKD Risk Assessment**: 8-parameter clinical data input form
- **AI Prediction**: Stage-wise CKD prediction (Stage 1-5) with risk score
- **Explainable AI**: SHAP-based feature importance visualization
- **History Tracking**: View past assessments and trends
- **Profile Management**: User settings and data management

### 🎨 UI/UX Highlights
- Clean healthcare-themed design (blue/green palette)
- Professional medical app interface
- Color-coded risk indicators
- Responsive and intuitive navigation
- Input validation with helpful hints

## 🏗️ Technical Architecture

### Tech Stack
- **Framework**: React Native CLI (JavaScript)
- **Navigation**: React Navigation v6
- **State Management**: React Hooks (useState, useEffect)
- **API Client**: Axios
- **Local Storage**: AsyncStorage
- **UI Components**: Custom reusable components

### Folder Structure
```
CKD_RISK_APP/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.js
│   │   ├── InputField.js
│   │   ├── Header.js
│   │   ├── RiskIndicator.js
│   │   └── LoadingSpinner.js
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/             # All app screens
│   │   ├── SplashScreen.js
│   │   ├── auth/
│   │   │   ├── LoginScreen.js
│   │   │   └── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── CKDInputScreen.js
│   │   ├── PredictionResultScreen.js
│   │   ├── ShapExplanationScreen.js
│   │   ├── HistoryScreen.js
│   │   └── ProfileScreen.js
│   ├── services/            # API and storage services
│   │   ├── api.js
│   │   └── storage.js
│   ├── utils/               # Utilities and constants
│   │   ├── constants.js
│   │   └── validation.js
│   └── styles/              # Global styles
│       ├── colors.js
│       └── common.js
├── App.tsx                  # Root component
└── package.json
```

## 📱 Screens Overview

### 1. Splash Screen
- App branding and logo
- Auto-navigation based on auth status

### 2. Authentication
- **Login**: Email/password + guest mode
- **Register**: Full name, email, age, password with medical disclaimer

### 3. Home Dashboard
- Welcome message
- Latest prediction summary
- Quick actions: Check Risk, View History, Profile

### 4. CKD Input Form
8 clinical parameters:
- Age (years)
- Gender (Male/Female/Other)
- Blood Pressure (mmHg)
- Serum Creatinine (mg/dL)
- Blood Urea (mg/dL)
- Blood Glucose (mg/dL)
- Albumin (g/dL)
- Hemoglobin (g/dL)

### 5. Prediction Result
- CKD Stage (1-5)
- Risk Score (0-100%)
- Color-coded indicator
- Medical advice (non-diagnostic)

### 6. SHAP Explanation
- Feature importance visualization
- Positive/negative impact indicators
- Simple AI explanations
- Technical details

### 7. History & Trends
- Past predictions list
- Summary statistics
- Timeline view

### 8. Profile & Settings
- User information
- App information
- Data management
- Logout

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- React Native development environment
- Android Studio / Xcode (for running on devices)

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd "c:\React Native\CKD_RISK\CKD_RISK_APP"
   ```

2. **Install dependencies** (Already done)
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Configure Backend API**
   
   Edit `src/utils/constants.js`:
   ```javascript
   export const API_CONFIG = {
     BASE_URL: 'http://YOUR_BACKEND_IP:8000/api',
     // For Android emulator: 'http://10.0.2.2:8000/api'
     // For iOS simulator: 'http://localhost:8000/api'
     // For real device: 'http://192.168.x.x:8000/api'
   };
   ```

5. **Run the app**
   
   **For Android:**
   ```bash
   npm run android
   ```
   
   **For iOS:**
   ```bash
   npm run ios
   ```

## 🔌 Backend API Integration

### Expected API Endpoints

#### 1. POST /api/predict
**Request:**
```json
{
  "age": 45,
  "gender": "Male",
  "blood_pressure": 140,
  "serum_creatinine": 2.5,
  "blood_urea": 45,
  "blood_glucose": 120,
  "albumin": 3.5,
  "hemoglobin": 12.5
}
```

**Response:**
```json
{
  "stage": 3,
  "riskScore": 65,
  "shapSummary": [
    {
      "feature": "Serum Creatinine",
      "impact": 0.45,
      "value": 2.5
    },
    {
      "feature": "Blood Pressure",
      "impact": 0.25,
      "value": 140
    }
  ]
}
```

#### 2. POST /api/auth/login
**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

#### 3. POST /api/auth/register
Similar structure to login

### Mock Data Mode
The app includes mock prediction data for testing without a backend. See `src/services/api.js` for implementation.

## 🎨 Color Scheme

```javascript
Primary: #2C7BB6 (Medical Blue)
Secondary: #4CAF50 (Healthy Green)
Success: #4CAF50
Warning: #FF9800
Danger: #F44336

CKD Stages:
Stage 1: #4CAF50 (Green - Mild)
Stage 2: #8BC34A (Light Green)
Stage 3: #FF9800 (Orange - Moderate)
Stage 4: #FF5722 (Deep Orange)
Stage 5: #F44336 (Red - Severe)
```

## ⚠️ Important Disclaimers

### Medical Disclaimer
This application is designed for **educational and self-assessment purposes only**. It is NOT a substitute for professional medical advice, diagnosis, or treatment.

**Key Points:**
- This app uses AI/ML models for prediction purposes only
- Results are NOT clinical diagnoses
- Always consult qualified healthcare professionals
- Do not make medical decisions based solely on this app
- In case of emergency, contact your doctor immediately

### Academic Use
This is a capstone project demonstrating:
- Mobile app development skills
- AI/ML integration
- Healthcare technology application
- Explainable AI implementation

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration with disclaimer consent
- [ ] Login/logout functionality
- [ ] Guest mode access
- [ ] CKD input form validation
- [ ] Prediction generation
- [ ] SHAP explanation display
- [ ] History tracking
- [ ] Profile management

### Sample Test Data
```
Age: 55
Gender: Male
Blood Pressure: 150 mmHg
Serum Creatinine: 2.8 mg/dL
Blood Urea: 50 mg/dL
Blood Glucose: 130 mg/dL
Albumin: 3.2 g/dL
Hemoglobin: 11.5 g/dL

Expected: Stage 3-4, Moderate to High Risk
```

## 📚 Dependencies

### Core Dependencies
```json
{
  "@react-navigation/native": "^6.x",
  "@react-navigation/native-stack": "^6.x",
  "react-native-screens": "^3.x",
  "react-native-safe-area-context": "^4.x",
  "axios": "^1.x",
  "@react-native-async-storage/async-storage": "^1.x"
}
```

## 🎓 For Academic Viva/Demo

### Key Discussion Points
1. **XGBoost Model**: Explain gradient boosting algorithm
2. **SHAP Values**: Demonstrate feature importance interpretation
3. **8 Clinical Parameters**: Justify feature selection
4. **Mobile-First Approach**: Accessibility and convenience
5. **Explainable AI**: Transparency in healthcare AI
6. **User Privacy**: Local data storage approach
7. **Validation Strategy**: Input validation and error handling

### Demo Flow
1. Show splash screen and branding
2. Demonstrate registration with disclaimer
3. Input sample clinical data
4. Display prediction result
5. Explain SHAP visualization
6. Show history tracking
7. Discuss limitations and future work

## 🔮 Future Enhancements

- [ ] Multi-language support
- [ ] PDF report generation
- [ ] Data visualization charts
- [ ] Doctor consultation booking
- [ ] Health tips and recommendations
- [ ] Reminders for regular checkups
- [ ] Integration with wearable devices
- [ ] Cloud sync for multi-device access

## 📄 License

This is an academic project. Please consult with your institution regarding usage and distribution.

## 👨‍💻 Developer Notes

### Running on Physical Device
1. Enable USB debugging on Android device
2. Connect via USB
3. Run `adb devices` to verify connection
4. Run `npm run android`

### Troubleshooting
- **Metro bundler issues**: Run `npx react-native start --reset-cache`
- **Build errors**: Clean build with `cd android && ./gradlew clean`
- **iOS pod issues**: `cd ios && pod deintegrate && pod install`

## 📞 Support

For academic inquiries or technical issues, please refer to your project supervisor or course coordinator.

---

**Built with ❤️ for Final Year Engineering Project**

**Technology Stack**: React Native CLI | XGBoost | SHAP | Explainable AI
