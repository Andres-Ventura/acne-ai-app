# 🤖 Project Summary – Clear Skin AI

An AI-powered mobile app that analyzes users' skin via facial scans, tracks routines and diet, and delivers personalized skincare product recommendations. It combines computer vision, machine learning, and gamification to help users achieve clearer skin.

**Tech Overview:**  
- **Frontend:** React Native (Expo), TypeScript, NativeWind (Tailwind for RN)  
- **Backend:** Python Flask, TensorFlow Lite, OpenCV  
- **Database:** PostgreSQL (Supabase)  
- **Authentication:** Supabase Auth (JWT)  
- **Cloud:** AWS (EC2, S3, Lambda)  
- **AI:** TensorFlow Lite (on-device), Scikit-learn (recommendations)  
- **Tooling:** Docker, GitHub Actions, Sentry

---

## 🗂️ Project Structure

```text
clear-skin-ai/
├── apps/
│   ├── mobile/                   # React Native app
│   │   ├── src/
│   │   │   ├── features/
│   │   │   │   ├── scan/         # Facial analysis
│   │   │   │   │   ├── components/
│   │   │   │   │   ├── hooks/
│   │   │   │   │   ├── services/
│   │   │   │   │   └── screens/
│   │   │   │   ├── recommendations/
│   │   │   │   ├── routine/
│   │   │   │   └── dashboard/
│   │   │   ├── components/       # Shared UI
│   │   │   ├── navigation/
│   │   │   ├── providers/
│   │   │   ├── lib/
│   │   │   ├── assets/
│   │   │   └── App.tsx
│   │   ├── app.json
│   │   └── package.json
│   └── backend/                  # Flask API
│       ├── src/
│       │   ├── api/v1/
│       │   │   ├── scan.py
│       │   │   ├── recommend.py
│       │   │   └── auth.py
│       │   ├── models/
│       │   ├── services/ai/
│       │   ├── services/storage/
│       │   ├── services/auth/
│       │   ├── utils/
│       │   └── main.py
│       ├── Dockerfile
│       ├── requirements.txt
│       └── alembic/
├── packages/
│   └── shared/
│       └── src/types/
│           ├── scan.ts
│           ├── user.ts
│           └── product.ts
├── infra/
│   ├── terraform/
│   ├── docker-compose.yml
│   └── scripts/
├── tests/
│   ├── mobile/
│   │   ├── unit/
│   │   └── e2e/
│   └── backend/
│       ├── unit/
│       └── integration/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── SKIN_MODEL.md
├── .github/workflows/
│   ├── mobile-ci.yml
│   └── backend-deploy.yml
├── .env.example
├── package.json
├── Dockerfile
└── README.md
```

---

## 🧠 Implementation Considerations

### 🔬 AI Integration
- TensorFlow Lite models stored in `backend/src/services/ai/models`
- On-device processing for facial scan
- Cloud-based enhancement for product recommendations

### ⚙️ State Management
- Zustand for global app state (profile, scan history)
- React Query for async data + caching

### 🚀 Performance
- Lazy-loading for heavy UI components
- Redis caching for product recs

### 🔒 Security
- JWT auth with refresh tokens
- Pre-signed S3 URLs for scan uploads
- Row-Level Security (Supabase)

### 🧪 Testing Strategy
- **Unit Tests:** Component and service logic
- **Integration Tests:** API + mock DB
- **E2E Tests:** Full user flow (scan → results → recommendations)
- **Bias Testing:** Skin tone diversity

### 🏗️ Scalability Patterns
- Feature-based file structure
- API versioning enabled early
- Async task queues for AI jobs

### 📱 Mobile Optimization
- Compress TensorFlow Lite models to < 5MB
- Offline cache of recent scans and results

### 🛠️ Monitoring & UX
- Sentry for error tracking (frontend/backend)
- NativeWind for light/dark mode theming
