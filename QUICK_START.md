# 🚀 Quick Start Guide - CKD Risk Assessment App

## ⚡ Quick Setup (5 Minutes)

### Step 1: Test the App Immediately

The app is **ready to run** with mock data. Backend integration is optional for now.

#### For Android:
```bash
cd "c:\React Native\CKD_RISK\CKD_RISK_APP"
npm run android
```

#### For iOS (macOS only):
```bash
cd "c:\React Native\CKD_RISK\CKD_RISK_APP"
cd ios && pod install && cd ..
npm run ios
```

### Step 2: Login Options

You have 3 ways to access the app:

1. **Guest Mode** (Fastest)
   - Tap "Continue as Guest" on login screen
   - Full app functionality without registration

2. **Register New Account**
   - Tap "Register"
   - Fill in details
   - Accept medical disclaimer
   - Auto-login after registration

3. **Demo Login** (if backend configured)
   - Email: demo@ckdapp.com
   - Password: demo123

### Step 3: Try a Sample Prediction

Use these test values for demonstration:

```
Age: 58
Gender: Male
Blood Pressure: 145
Serum Creatinine: 2.5
Blood Urea: 48
Blood Glucose: 125
Albumin: 3.4
Hemoglobin: 12.0
```

Expected Result: **Stage 3, ~60% Risk** (Moderate)

---

## 🔧 Backend Integration (Optional)

### When Backend is Ready

1. **Update API URL** in `src/utils/constants.js`:

```javascript
export const API_CONFIG = {
  BASE_URL: 'http://YOUR_IP:8000/api',
  // Examples:
  // Android Emulator: 'http://10.0.2.2:8000/api'
  // iOS Simulator: 'http://localhost:8000/api'
  // Physical Device: 'http://192.168.1.100:8000/api'
};
```

2. **Test API Connection**
   - The app will automatically use real API
   - Falls back to mock data if API fails
   - Check Metro bundler logs for API errors

### Backend Requirements

Your backend should provide:

**POST /api/predict**
```json
Request: {
  "age": number,
  "gender": string,
  "blood_pressure": number,
  "serum_creatinine": number,
  "blood_urea": number,
  "blood_glucose": number,
  "albumin": number,
  "hemoglobin": number
}

Response: {
  "stage": number (1-5),
  "riskScore": number (0-100),
  "shapSummary": [
    { "feature": string, "impact": number, "value": number }
  ]
}
```

---

## 📱 Device-Specific Instructions

### Android Emulator
1. Launch Android Studio AVD
2. Start emulator
3. Run: `npm run android`

### Android Physical Device
1. Enable Developer Mode
2. Enable USB Debugging
3. Connect via USB
4. Run: `npm run android`

### iOS Simulator (macOS)
1. Open Xcode
2. Open Simulator
3. Run: `npm run ios`

### iOS Physical Device (macOS)
1. Connect iPhone via USB
2. Trust computer on device
3. Open `ios/CKD_RISK_APP.xcworkspace` in Xcode
4. Select your device
5. Click Run

---

## 🐛 Common Issues & Fixes

### Issue 1: Metro Bundler Won't Start
```bash
npx react-native start --reset-cache
```

### Issue 2: Android Build Fails
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Issue 3: iOS Build Fails
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Issue 4: "Unable to resolve module"
```bash
npm install
npx react-native start --reset-cache
```

### Issue 5: Red Screen on App Launch
- Check Metro bundler terminal for errors
- Ensure all dependencies are installed
- Try clearing cache: `npm start -- --reset-cache`

---

## ✅ Feature Checklist

Test all features before demo:

- [ ] Splash screen loads
- [ ] Can login as guest
- [ ] Can register new account
- [ ] Medical disclaimer shows
- [ ] Home screen displays
- [ ] Can enter CKD data (8 fields)
- [ ] Form validation works
- [ ] Prediction generates successfully
- [ ] Risk indicator shows correct color
- [ ] SHAP explanation displays
- [ ] History saves predictions
- [ ] Can view past predictions
- [ ] Profile shows user data
- [ ] Can logout successfully

---

## 🎯 Demo Script for Presentation

### 1. Introduction (30 seconds)
"This is a mobile app for CKD risk assessment using XGBoost and SHAP for explainable AI."

### 2. Show Features (2-3 minutes)
- Open app → Splash screen
- Login as guest
- Navigate to "Check CKD Risk"
- Enter sample clinical data
- Show validation (try invalid input)
- Generate prediction
- Explain risk indicator colors
- Show SHAP explanation screen
- View history

### 3. Technical Highlights (1 minute)
- React Native CLI (cross-platform)
- 8 clinical parameters
- XGBoost ML model
- SHAP for transparency
- Local data storage
- Professional healthcare UI

### 4. Discuss Limitations
- Educational purpose only
- Not a medical diagnostic tool
- Requires real clinical test results
- Should be used with doctor consultation

---

## 📊 Understanding the Results

### CKD Stages Explained

| Stage | GFR Range | Risk Color | Description |
|-------|-----------|------------|-------------|
| 1 | ≥ 90 | 🟢 Green | Kidney damage with normal function |
| 2 | 60-89 | 🟢 Light Green | Mild decrease in function |
| 3 | 30-59 | 🟠 Orange | Moderate decrease - action needed |
| 4 | 15-29 | 🔴 Deep Orange | Severe - prepare for treatment |
| 5 | < 15 | 🔴 Red | Kidney failure - immediate care |

### SHAP Values Interpretation

- **Positive Impact**: Feature increases CKD risk
- **Negative Impact**: Feature decreases CKD risk
- **Higher Absolute Value**: More important feature

Example:
- Serum Creatinine +0.45 → Strongly increases risk
- Hemoglobin -0.10 → Slightly decreases risk

---

## 🎓 Academic Viva Questions & Answers

### Q: Why React Native CLI over Expo?
**A:** React Native CLI provides full native control, better for production apps, and allows custom native modules if needed.

### Q: Why these 8 specific parameters?
**A:** Selected using SelectKBest feature selection algorithm. These 8 features provide optimal balance between accuracy and data collection feasibility.

### Q: How does SHAP make AI explainable?
**A:** SHAP uses game theory to calculate each feature's contribution to the prediction, making the "black box" AI model transparent and trustworthy for healthcare.

### Q: Why local storage instead of cloud?
**A:** Privacy-first approach. Patient health data stays on device. Complies with data protection principles.

### Q: What if the prediction is wrong?
**A:** App clearly states it's for screening/education only. All results include disclaimer to consult healthcare professionals.

---

## 📞 Need Help?

### Development Issues
1. Check Metro bundler logs
2. Review React Native documentation
3. Check Stack Overflow with error message

### API Integration
1. Verify backend is running
2. Check network connectivity
3. Use Postman to test API endpoints
4. Review `src/services/api.js` for request format

### Academic Questions
- Consult project supervisor
- Review ML model documentation
- Check SHAP library documentation

---

## 🎉 You're Ready!

The app is fully functional and ready for:
- ✅ Development testing
- ✅ Academic demonstration
- ✅ Viva presentation
- ✅ Backend integration (when ready)

**Start the app and explore all features!**

```bash
npm run android  # or npm run ios
```

Good luck with your capstone project! 🚀
