# 📱 Acne AI App – Feature Breakdown

---

## 🧩 Task 1: Real-Time Facial Scan & Analysis

### 🧑‍💻 User Story
As a user with acne-prone skin, I want to scan my face using my phone's camera so that the AI instantly identifies problem areas and triggers.

### 🧠 Scope Details

**Files/Modules**
- `camera_controller.js` – Camera access
- `ai_processor.py` – TensorFlow Lite model for acne detection
- `scan_ui.jsx` – Scanning interface

**UI Components**
- Pill-shaped scan button
- Live camera viewport
- Face landmark overlay
- Results modal

**Data/State**
- Inputs: Camera stream, user skin type
- Outputs: Acne zone heatmap, severity score (1–10)
- State: `isScanning`, `scanResult`, `cameraPermission`

**Flow**
1. User taps scan button → Accesses camera  
2. AI overlays face landmarks → Guides positioning  
3. On capture → AI analysis (≤3s) → Shows results modal

**API/Backend**
- `POST /scan/process` → Returns JSON acne map

**Validation/Edge Cases**
- Low light, multiple faces, camera permission denied

**Out of Scope**
- Diagnosing medical conditions (e.g. rosacea)

### 🔁 Cross-Cutting Concerns
- **Security**: Encrypt image data in transit  
- **Analytics**: Track `scan_success_rate` with `severity_score`

### ✅ Acceptance Criteria
- Scan completes in ≤3s on mid-tier devices  
- ≥89% acne detection accuracy vs dermatologist benchmark  
- Works offline with cached model

### ⚠️ Risks / Unknowns
- Model bias on darker skin tones  
- iOS camera latency

---

## 🧩 Task 2: Personalized Product Recommendations

### 🧑‍💻 User Story
As a new user, I want product suggestions based on my scan and routine so I can avoid ingredients that worsen my acne.

### 🧠 Scope Details

**Files/Modules**
- `recommendation_engine.py` – ML model
- `product_db.json` – 50k+ skincare products
- `product_card.jsx` – UI product display

**UI Components**
- "Avoid/Use" badges
- Ingredient warnings
- Filter toolbar

**Data/State**
- Inputs: Scan results, logged routine/diet
- Outputs: Ranked product list with conflict reasons
- State: `recommendations`, `user_allergens`

**Flow**
1. Post-scan → Match products to profile  
2. Output Top 3 + alternatives  
3. Clicking product → Show ingredient conflicts

**API/Backend**
- `GET /recommend?user_id`

**Validation/Edge Cases**
- Unknown products, conflicting preferences

**Out of Scope**
- E-commerce purchasing

### 🔁 Cross-Cutting Concerns
- **Localization**: Translate warnings in 20+ languages  
- **Analytics**: Track `product_click`, `avoid_reason`

### ✅ Acceptance Criteria
- Returns results ≤1.5s  
- Flags ≥95% of user allergens  
- Explanation for all “Avoid” results

### ⚠️ Risks / Unknowns
- Weekly product updates may cause stale data

---

## 🧩 Task 3: Routine Tracking & Gamification

### 🧑‍💻 User Story
As a long-term user, I want streak rewards and visuals so I stay motivated to maintain my skincare routine.

### 🧠 Scope Details

**Files/Modules**
- `streak_manager.js` – Daily tracking
- `progress_dashboard.jsx` – Duolingo-style timeline

**UI Components**
- Streak counter  
- Achievement badges  
- Health timeline

**Data/State**
- Inputs: Logged routines, scan history  
- Outputs: Streak count, skin trendline  
- State: `current_streak`, `badges_earned`

**Flow**
1. Log routine → Streak increments  
2. Weekly scan → Updates health score  
3. 7-day streak → Unlock badge + animation

**API/Backend**
- `POST /log/routine`

**Validation/Edge Cases**
- Timezone shifts, missed day resets

**Out of Scope**
- Social sharing

### 🔁 Cross-Cutting Concerns
- **Analytics**: Track `streak_length` vs `skin_score`

### ✅ Acceptance Criteria
- Streak persists after restart  
- Confetti animation on 7/30/100-day milestones  
- Timeline shows acne reduction %

### ⚠️ Risks / Unknowns
- Potential data loss if log fails

---

## 🧩 Task 4: Diet & Skincare Input Logging

### 🧑‍💻 User Story
As a health-conscious user, I want to log meals and products so the AI can correlate them with breakout patterns.

### 🧠 Scope Details

**Files/Modules**
- `log_entry.jsx` – Input form
- `correlation_analyzer.py` – Trigger detection

**UI Components**
- Quick-add shortcuts  
- Barcode scanner  
- Auto-suggest inputs

**Data/State**
- Inputs: Food/product photos, manual logs  
- Outputs: Alerts (e.g., "Dairy linked to breakouts")  
- State: `recent_logs`, `identified_triggers`

**Flow**
1. Log "cheese pizza" + breakout next day  
2. After 3 patterns → AI flags dairy  
3. Alert: “Consider reducing dairy”

**API/Backend**
- `POST /log/trigger`

**Validation/Edge Cases**
- Duplicate logs, false positives (e.g., stress)

**Out of Scope**
- Calorie counting

### 🔁 Cross-Cutting Concerns
- **Localization**: Support for 15+ cuisines

### ✅ Acceptance Criteria
- Barcode scanner recognizes ≥90% of skincare products  
- Trigger alert fires after ≥3 data points  
- User can flag false positives

### ⚠️ Risks / Unknowns
- GDPR compliance with health data

---

## 🧩 Task 5: Skin Progress Dashboard

### 🧑‍💻 User Story
As a returning user, I want to visually track my skin improvement trends over time.

### 🧠 Scope Details

**Files/Modules**
- `analytics_dashboard.jsx` – Data visualizations  
- `photo_comparison.js` – Side-by-side views

**UI Components**
- Monthly timeline  
- Heatmap comparison  
- Metric charts

**Data/State**
- Inputs: Past scans, routine logs  
- Outputs: Acne % drop, "zones improved" map  
- State: `time_range`, `comparison_mode`

**Flow**
1. Choose “Last 90 Days” → Graphs load  
2. Toggle “Cheek Zone” → Before/after images  
3. Hover chart → Tooltip with details

**API/Backend**
- `GET /user/analytics?timeframe`

**Validation/Edge Cases**
- Unaligned scan angles, empty history

**Out of Scope**
- Exporting medical PDFs

### 🔁 Cross-Cutting Concerns
- **Performance**: Lazy-load visual data

### ✅ Acceptance Criteria
- Dashboard loads in ≤2s with 1 year of data  
- Image overlay tool is ≥90% accurate  
- Empty state includes "Scan now" prompt

### ⚠️ Risks / Unknowns
- Storage overhead for high-res image history
