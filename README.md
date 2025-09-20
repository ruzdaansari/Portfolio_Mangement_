# 📊 Portfolio Management App

A React application that showcases **portfolio performance analytics** along with a **news/news section**.  
It includes portfolio statistics like **monthly returns**, **equity curve with drawdown**, and **summary performance metrics**.  

---

## 🚀 Features

### Frontend (React + Vite)
- **Routing** with React Router (`news`, `Portfolio`, `ErrorPage`, etc.)
- **Portfolio Dashboard**
  - Monthly returns table (Year × Month)
  - Equity curve with drawdown (combined in single chart)
  - Trailing returns summary table (YTD, 1M, 3M, 1Y, etc.)
- **news/News Section**
  - news listing and detail pages
  - Data fetched from backend API
  - custom CSS

### Backend (Node/Express)
- Custom API to serve **news data**
- Static serving of portfolio data (Excel NAV Report)

---

## 🗂 Project Structure

```
src/
 ┣ components/
 ┃ ┣ newsDetails.js
 ┃ ┣ newsList.js
 ┃ ┣ EquityChart.js
 ┃ ┣ MonthlyReturnsTable.js
 ┃ ┣ Portfolio.js
 ┃ ┣ ErrorPage.js
 ┃ 
 ┣ layout/
 ┃ ┣ newsLayout.js
 ┃ ┣ RootLayout.js
 ┃ 
 ┣ css/
 ┃ ┣ newsList.css
 ┃ ┣ newsDetails.css
 ┃ ┣ EquityChart.css
 ┃ ┣ MonthlyReturnsTable.css
 ┃ ┣ Portfolio.css
 ┃ ┣ ErrorPage.css
 ┃ 
 ┣ App.css
 ┗ main.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/portfolio-app.git
cd portfolio-app
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run backend (API server)
```bash
cd Backend
npm install
npm start
```

Backend will run on `http://localhost:5000`

### 4️⃣ Run frontend
```bash
cd ..
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 📈 Portfolio Analytics

- **Monthly Returns Table**  
  Displays performance month by month, grouped by year.

- **Equity Curve + Drawdown**  
  A combined chart showing normalized NAV growth (equity curve) along with percentage drawdowns.

- **Trailing Returns Table**  
  Quick snapshot of portfolio vs benchmark (NIFTY50) returns.

---

## 📚 News

- news list view with summaries  
- Individual news detail pages  
- Content fetched dynamically from backend API  

---

## 🛠 Tech Stack

**Frontend:** React, React Router, Recharts, XLSX  
**Backend:** Node.js, Express  
**Styling:** Custom CSS  

---


## 👩‍💻 Author
Developed by Ruzda Ansari  

---

## 📜 License
This project is licensed under the MIT License.
