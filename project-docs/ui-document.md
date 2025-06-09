# Acne AI App – Updated UI Design Spec (Screenshot Matched)

## Layout Structure

### Root Container
- **Width**: 100vw
- **Height**: 100vh
- **Background**: `#FFFFFF`
- **Overflow**: scroll (vertical)

---

### Header (Progress Bar)
- **Height**: 8px
- **Background**: `#FEC21E`
- **Border Radius**: 4px
- **Padding**: 0 16px

---

## Main Content

### Character Section
- **Alignment**: Center
- **Graphic**: Character avatar with context-based expressions
- **Speech Bubble**:
  - Background: `#F2F2F2`
  - Border Radius: 12px
  - Text Color: `#333333`
  - Padding: 12px 16px
  - Font: Roboto, 16px, 500

---

### Multiple Choice Buttons
- **Width**: 100% (max-width: 340px)
- **Height**: 56px
- **Background**: `#FFFFFF`
- **Border**: 1px solid `#E0E0E0`
- **Border Radius**: 12px
- **Text Color**: `#333333`
- **Font**: Roboto, 16px, 500
- **Spacing**: 16px vertical gap between buttons
- **Active/Hover State**:
  - Border: 1px solid `#6BD9E6`
  - Background: `#E6F8F6`
  - Shadow: subtle, rgba(0, 0, 0, 0.05)

---

### Primary Button – Continue
- **Width**: 100% (max-width: 340px)
- **Height**: 56px
- **Background**: `#1AC9A4`
- **Text Color**: `#FFFFFF`
- **Font**: Roboto, 16px, 600
- **Border Radius**: 12px
- **Shadow**: `0 2px 4px rgba(0, 0, 0, 0.1)`
- **State Effects**:
  - Hover: Slight scale(1.02)
  - Active: scale(0.98)

---

## Color Palette

| Use            | Color     | Hex       |
|----------------|-----------|-----------|
| Primary Button | Teal      | `#1AC9A4` |
| Progress Bar   | Yellow    | `#FEC21E` |
| Border         | Light Gray| `#E0E0E0` |
| Text           | Dark Gray | `#333333` |
| Background     | White     | `#FFFFFF` |
| Speech Bubble  | Soft Gray | `#F2F2F2` |
| Hover Fill     | Light Teal| `#E6F8F6` |

---

## Typography

| Element         | Font     | Size  | Weight |
|-----------------|----------|-------|--------|
| Question Text   | Roboto   | 18px  | 600    |
| Option Text     | Roboto   | 16px  | 500    |
| Button Text     | Roboto   | 16px  | 600    |

---

## Interactions & Transitions

- **Selected Option**:
  - Background: `#E6F8F6`
  - Border: `#6BD9E6`
- **Button Press**:
  - Scale(0.98)
  - Opacity: 0.95
- **Page Transitions**: Slide left/right, ease-in-out, 300ms

---

## Responsiveness

- **Mobile-first** (default)
- **Tablet**:
  - Options in 2-column layout if screen width > 768px
  - Retain center-aligned elements
