# 📱 CKD Risk Assessment App - Visual Flow Guide

## 🗺️ App Navigation Flow

```
┌─────────────────┐
│  Splash Screen  │ ← App Launch (2 seconds)
│   🏥 Logo       │
└────────┬────────┘
         │
         ▼
    ┌────┴────┐
    │  Auth?  │
    └────┬────┘
         │
    ┌────┴──────────┐
    │               │
    ▼               ▼
┌──────┐      ┌──────────┐
│Login │      │   Home   │
│Screen│◄────►│Dashboard │
└──┬───┘      └─────┬────┘
   │                │
   │                ├─► Check CKD Risk
   │                ├─► View History
   │                └─► Profile
   ▼
┌──────────┐
│Register  │
│Screen    │
└──────────┘

From Home Dashboard:
│
├─► CKD Input ──► Prediction ──► SHAP Explanation
│       │         Result             │
│       │            │               │
│       └────────────┴───────────────┘
│                    │
│                    ▼
│              [Save to History]
│
├─► History ──► View Past Predictions ──► SHAP Details
│
└─► Profile ──► Settings & Logout
```

## 📊 Screen-by-Screen Breakdown

### 1. 🎬 Splash Screen
```
┌──────────────────────┐
│                      │
│       🏥             │
│                      │
│   CKD Risk          │
│   Assessment        │
│                      │
│   Self-Assessment    │
│   and Stage-wise     │
│   Prediction using   │
│   Explainable AI     │
│                      │
│  Powered by         │
│  XGBoost & SHAP     │
│                      │
└──────────────────────┘
```

### 2. 🔐 Login Screen
```
┌──────────────────────┐
│  🏥 Welcome Back     │
│                      │
│  ┌────────────────┐  │
│  │ Email          │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │ Password       │  │
│  └────────────────┘  │
│                      │
│  [    Login    ]     │
│                      │
│  Continue as Guest   │
│                      │
│  Don't have account? │
│  Register            │
└──────────────────────┘
```

### 3. 📝 Register Screen
```
┌──────────────────────┐
│  Create Account      │
│                      │
│  ┌────────────────┐  │
│  │ Full Name      │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │ Email          │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │ Age            │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │ Password       │  │
│  └────────────────┘  │
│  ┌────────────────┐  │
│  │ Confirm Pass   │  │
│  └────────────────┘  │
│                      │
│  ☐ I accept medical  │
│     disclaimer       │
│                      │
│  [   Register   ]    │
└──────────────────────┘
```

### 4. 🏠 Home Dashboard
```
┌──────────────────────┐
│ Welcome, John!       │ [Logout]
├──────────────────────┤
│ Monitor your kidney  │
│ health with AI       │
└──────────────────────┘
┌──────────────────────┐
│ Latest Assessment    │
│                      │
│    ┌──────────┐      │
│    │ Stage 3  │      │
│    │   65%    │      │
│    │Moderate  │      │
│    └──────────┘      │
│  2024-01-15          │
│  [View Details]      │
└──────────────────────┘
┌──────────────────────┐
│ 🩺 Check CKD Risk    │
│ Start a new kidney   │
│ health assessment    │
└──────────────────────┘
┌──────────────────────┐
│ 📊 View History      │
│ Track your health    │
│ trends over time     │
└──────────────────────┘
┌──────────────────────┐
│ 👤 Profile & Settings│
│ Manage your account  │
└──────────────────────┘
```

### 5. 📋 CKD Input Form
```
┌──────────────────────┐
│ CKD Risk Assessment  │ [←]
├──────────────────────┤
│ 📋 Instructions      │
│ Enter your latest    │
│ clinical test results│
└──────────────────────┘
│ Personal Information │
├──────────────────────┤
│ Age                  │
│ ┌────────────────┐   │
│ │ 58             │   │
│ └────────────────┘   │
│ years (1-120)        │
│                      │
│ Gender               │
│ ┌────────────────┐   │
│ │ Male        ▼  │   │
│ └────────────────┘   │
│                      │
│ Clinical Parameters  │
├──────────────────────┤
│ Blood Pressure       │
│ ┌────────────────┐   │
│ │ 145            │   │
│ └────────────────┘   │
│ Normal: 90-120 mmHg  │
│                      │
│ Serum Creatinine     │
│ ┌────────────────┐   │
│ │ 2.5            │   │
│ └────────────────┘   │
│ Normal: 0.7-1.3 mg/dL│
│                      │
│ [... 6 more fields]  │
│                      │
│ [Get Prediction]     │
└──────────────────────┘
```

### 6. 🎯 Prediction Result
```
┌──────────────────────┐
│ Assessment Result    │ [←]
├──────────────────────┤
│ Your CKD Risk        │
│ Assessment           │
│                      │
│  ┌────────────────┐  │
│  │   Stage 3      │  │
│  │                │  │
│  │     65%        │  │
│  │                │  │
│  │ Moderate Risk  │  │
│  └────────────────┘  │
│                      │
│ Moderate decrease    │
│ in GFR               │
│ GFR 30-59            │
└──────────────────────┘
┌──────────────────────┐
│ Medical Advice       │
├──────────────────────┤
│ Consult a           │
│ nephrologist.       │
│ Follow dietary      │
│ restrictions and    │
│ medication          │
└──────────────────────┘
│ [View AI Explanation]│
│ [   View History   ] │
│ [  Back to Home   ]  │
└──────────────────────┘
```

### 7. 🤖 SHAP Explanation
```
┌──────────────────────┐
│ AI Explanation       │ [←]
├──────────────────────┤
│ 🤖 How AI Made This  │
│    Prediction        │
│                      │
│ Using SHAP to show   │
│ which factors most   │
│ influenced your risk │
└──────────────────────┘
┌──────────────────────┐
│ Feature Importance   │
├──────────────────────┤
│ Serum Creatinine     │
│ Value: 2.5           │
│ Increases Risk       │
│ ████████████ 45%     │
│                      │
│ Blood Pressure       │
│ Value: 145           │
│ Increases Risk       │
│ ██████ 25%           │
│                      │
│ Blood Urea           │
│ Value: 48            │
│ Increases Risk       │
│ ████ 15%             │
│                      │
│ Hemoglobin           │
│ Value: 12.0          │
│ Decreases Risk       │
│ ██ -10%              │
│                      │
│ Albumin              │
│ Value: 3.4           │
│ Decreases Risk       │
│ █ -5%                │
└──────────────────────┘
```

### 8. 📊 History Screen
```
┌──────────────────────┐
│ Prediction History   │ [←]
├──────────────────────┤
│ Summary              │
├──────────────────────┤
│  Total    Latest  Stage│
│    5        65%     3  │
│  Tests     Score       │
└──────────────────────┘
│ Assessment History   │ [Clear All]
├──────────────────────┤
│ ┌────────────────┐   │
│ │Stage 3│2024-01-15│  │
│ │  65%  │10:45 AM │  │
│ │Moderate decrease │  │
│ │Tap to view →    │  │
│ └────────────────┘   │
│                      │
│ ┌────────────────┐   │
│ │Stage 2│2024-01-10│  │
│ │  40%  │09:30 AM │  │
│ │Mild decrease    │  │
│ │Tap to view →    │  │
│ └────────────────┘   │
│                      │
│ [... more items]     │
└──────────────────────┘
```

### 9. 👤 Profile Screen
```
┌──────────────────────┐
│ Profile & Settings   │ [←]
├──────────────────────┤
│       👤             │
│                      │
│    John Doe          │
│  john@example.com    │
│    Age: 45 years     │
└──────────────────────┘
│ Account              │
├──────────────────────┤
│ 📧 Email           → │
│ 🔒 Change Password → │
└──────────────────────┘
│ App Information      │
├──────────────────────┤
│ ℹ️ About This App  → │
│ ⚕️ Medical Disclaimer→│
│ 📖 How It Works    → │
└──────────────────────┘
│ Data & Privacy       │
├──────────────────────┤
│ 🗑️ Clear History   → │
│ 🔐 Privacy Policy  → │
└──────────────────────┘
│                      │
│ [     Logout     ]   │
│                      │
│ Version 1.0.0        │
└──────────────────────┘
```

## 🎨 Color Coding System

### Risk Level Colors
```
Stage 1: 🟢 Green (#4CAF50)
├─ Low Risk
└─ GFR ≥ 90

Stage 2: 🟢 Light Green (#8BC34A)
├─ Mild Risk  
└─ GFR 60-89

Stage 3: 🟠 Orange (#FF9800)
├─ Moderate Risk
└─ GFR 30-59

Stage 4: 🔴 Deep Orange (#FF5722)
├─ High Risk
└─ GFR 15-29

Stage 5: 🔴 Red (#F44336)
├─ Very High Risk
└─ GFR < 15
```

## 🔄 Data Flow Diagram

```
User Input (CKD Form)
         │
         ▼
   Validation
         │
    ┌────┴────┐
    │  Valid? │
    └────┬────┘
         │
    Yes  │  No → Show Errors
         ▼
   API Call (or Mock)
         │
         ▼
  XGBoost Model
         │
         ▼
   SHAP Analysis
         │
         ▼
  JSON Response
  {
    stage: 3,
    riskScore: 65,
    shapSummary: [...]
  }
         │
         ▼
  Save to History
         │
         ▼
  Display Result
         │
    ┌────┴────┐
    │         │
    ▼         ▼
Prediction  SHAP
 Result   Explanation
```

## 📲 User Interaction Points

### Touch Interactions
1. **Buttons**: Tap to navigate/submit
2. **Input Fields**: Tap to enter text
3. **Cards**: Tap to view details
4. **Dropdown**: Tap to select gender
5. **History Items**: Tap to view past predictions
6. **Back Button**: Return to previous screen

### Form Interactions
```
Input Field States:
├─ Normal: White background, gray border
├─ Focused: Blue border (2px)
├─ Error: Red border + error message
└─ Disabled: Gray background
```

## 🎯 Navigation Patterns

### Stack Navigation
```
Splash
  └─► Login/Register
       └─► Home (Root)
            ├─► CKD Input
            │    └─► Prediction Result
            │         └─► SHAP Explanation
            ├─► History
            │    └─► SHAP Explanation (from item)
            └─► Profile
```

### Back Button Behavior
- Hardware back (Android): Goes to previous screen
- Header back button: Goes to previous screen
- Home screen: Exits app (with confirmation)

## 💾 Data Persistence

```
AsyncStorage
├─ @user_token: "jwt_token"
├─ @user_data: { name, email, age }
├─ @consent_given: "true"
└─ @prediction_history: [
     {
       id: "1",
       stage: 3,
       riskScore: 65,
       timestamp: "2024-01-15T10:45:30Z",
       inputs: {...},
       shapSummary: [...]
     },
     ...
   ]
```

## 🎨 UI Component Hierarchy

```
App
└─ NavigationContainer
   └─ Stack.Navigator
      ├─ SplashScreen
      ├─ LoginScreen
      │  ├─ InputField (email)
      │  ├─ InputField (password)
      │  └─ Button (login)
      ├─ HomeScreen
      │  ├─ Header
      │  ├─ RiskIndicator (if has prediction)
      │  └─ Button (actions)
      ├─ CKDInputScreen
      │  ├─ Header
      │  ├─ InputField x8
      │  ├─ Button (submit)
      │  └─ LoadingSpinner (when processing)
      ├─ PredictionResultScreen
      │  ├─ Header
      │  ├─ RiskIndicator
      │  └─ Button (actions)
      └─ [Other Screens...]
```

---

## 🎓 Key Features Showcase

### 1. Validation Example
```
Serum Creatinine Input:
├─ User enters: "25"
├─ Validation: FAIL (max is 15)
├─ Display: Red border + "Value must not exceed 15"
└─ Submit: BLOCKED until fixed
```

### 2. SHAP Visualization
```
Feature: Serum Creatinine
Value: 2.5 mg/dL
Impact: +0.45 (45% contribution)
Bar: ████████████ (Red - Increases Risk)
Text: "High creatinine increases CKD risk"
```

### 3. Risk Indicator
```
Input: stage=3, riskScore=65
Output:
  ┌─────────────┐
  │  Stage 3    │ ← Orange background
  │             │
  │    65%      │ ← Large, bold
  │             │
  │ Moderate    │ ← Risk level
  │   Risk      │
  └─────────────┘
```

---

**This visual guide complements the technical documentation and provides a clear picture of the app's flow and UI!**

🎉 **Ready to present and demo!**
