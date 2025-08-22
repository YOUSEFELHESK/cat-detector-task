# 🐱 Cat Detector Task

This project simulates processing a video stream frame by frame to detect if a cat is present.  
Each frame is either:

- `0` → no cat detected  
- `1` → cat detected  

Because some frames may be corrupted (outliers), the state only changes if a certain number of **consecutive frames** agree on a new state.

---

## 📌 How It Works

- The detector starts with state = `0` (no cat).
- You configure how many consecutive frames are required before the state changes (e.g., 3).
- Example:  
  If 3 consecutive `1`s appear while state = 0 → the state changes to 1.  
  If 3 consecutive `0`s appear while state = 1 → the state changes back to 0.  
  Single outlier frames are ignored.

---

## 📂 Project Structure

```bash
cat-detector-task/
├── src/
│ ├── CatDetector.ts # main detector class
│ └── test.ts # test runner
├── input.txt # test cases
├── package.json
├── tsconfig.json
└── README.md
---

## ▶️ Getting Started

### 1. Install dependencies

```bash
npm install
npm run start
