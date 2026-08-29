# StockVault — Smart Portfolio Tracker

> **"Track. Analyze. Understand."**  
> A feature-rich, high-performance, dark-themed educational financial web application built with Python, Flask, HTML5, Vanilla CSS3, JavaScript, and Chart.js.

Developed for the **CodeAlpha Python Programming Internship**.

---

## 📌 Project Overview

**StockVault** is an interactive stock portfolio tracking and investment calculation platform. Designed to go significantly beyond basic assignment requirements, StockVault presents a modern financial dashboard experience with dynamic arithmetic calculations, portfolio allocation analytics, risk concentration indicators, rule-based portfolio insights, CSV/TXT data export and import capabilities, and responsive glassmorphic UI design.

> ⚠️ **IMPORTANT EDUCATIONAL DISCLAIMER**  
> StockVault is an educational portfolio tracker built using a manually predefined Python stock price dictionary as required by the CodeAlpha assignment. It does **not** fetch live stock market data and does **not** provide financial advice.

---

## ✨ Features

- 📈 **Dynamic Investment Calculator**: Computes `Investment = Stock Price × Quantity` instantly in Indian Rupees (₹).
- 📚 **Hardcoded Stock Database**: Predefined dictionary containing realistic sample prices for 14 major companies across Technology, Automotive, Healthcare, Finance, and Entertainment.
- 📊 **Portfolio Allocation Analytics**: Automatically calculates percentage asset allocation per holding and renders interactive Chart.js Doughnut and Bar charts.
- 🛡️ **Risk Concentration Meter**: Evaluates portfolio risk concentration based on single-stock exposure (Low: 0-30%, Moderate: 31-50%, High: >50%).
- 💡 **Rule-Based Insights Engine**: Evaluates portfolio balance, sector exposure, and asset diversification, displaying educational feedback messages.
- 💾 **CSV & TXT Data Export**: Generate downloadable `.csv` spreadsheets and formatted ASCII `.txt` report documents.
- 📥 **CSV Data Import**: Upload previously exported CSV files to instantly restore or merge portfolio states.
- ⚡ **Demo Portfolio Loader**: One-click preset dataset loading for instant evaluator testing.
- 🌓 **Dark / Light Theme Toggle**: Modern glassmorphism UI with smooth theme switching and LocalStorage persistence.
- 📱 **Fully Responsive Layout**: Mobile-first grid styling converting table rows into accessible cards on small screens.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Python 3, Flask 3.0+ |
| **Templates** | Jinja2 |
| **Frontend** | HTML5, Vanilla CSS3 (Glassmorphism & Variables), JavaScript (ES6) |
| **Charts** | Chart.js 4.x (Doughnut, Bar, Sector Pie) |
| **Icons** | FontAwesome 6.4 |
| **State Management** | Flask Session & LocalStorage |

---

## 📁 Project Architecture

```
StockVault/
├── app.py                      # Main Flask web application entry point & HTTP routes
├── stock_data.py               # Predefined stock database dictionary & metadata functions
├── portfolio_logic.py          # Arithmetic calculations, allocation logic, risk meter, CSV/TXT engines
├── requirements.txt            # Python dependencies (Flask, Gunicorn, python-dotenv)
├── README.md                   # Complete documentation & deployment guide
├── .gitignore                  # Git ignore rules
│
├── static/
│   ├── css/
│   │   └── style.css           # Glassmorphism design system, dark/light themes, responsive layout
│   └── js/
│       └── script.js           # AJAX handlers, dynamic calculation preview, Chart.js setup, modals
│
└── templates/
    ├── base.html               # Master layout with navigation, glass navbar, dynamic theme toggle
    ├── index.html              # Dashboard page (KPI metrics, Portfolio Snapshot, Allocation Doughnut)
    ├── portfolio.html          # Portfolio management (Add Holding form, Table, Import/Export)
    ├── analytics.html          # Analytics page (Bar charts, Sector distribution, Concentration Meter)
    ├── about.html              # Internship info, technology stack breakdown, features
    ├── 404.html                # Custom 404 Error page
    └── 500.html                # Custom 500 Error page
```

---

## 🚀 How to Run Locally

### Prerequisites
- Python 3.9 or higher installed on your system.

### Step 1: Clone or Navigate to Project Folder
```bash
cd C:\Users\Admin\.gemini\antigravity\scratch\StockVault
```

### Step 2: Create & Activate Virtual Environment
**On Windows (PowerShell / Command Prompt):**
```powershell
python -m venv venv
venv\Scripts\activate
```

**On macOS / Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Start the Flask Application
```bash
python app.py
```

### Step 5: Open in Browser
Open your browser and navigate to:
```
http://127.0.0.1:5000
```

---

## 📋 Satisfying Official CodeAlpha Requirements

1. **User Stock Selection/Entry**: Select stock symbols via search/dropdown in "Add Holding" modal.
2. **Quantity Entry**: Enter share quantities with strict numerical validation.
3. **Hardcoded Stock Prices Dictionary**: Defined in `stock_data.py`:
   ```python
   STOCK_PRICES = {
       "AAPL": 180, "TSLA": 250, "MSFT": 300, "GOOGL": 150, "AMZN": 190,
       "NVDA": 450, "META": 500, "NFLX": 600, "AMD": 160, "INTC": 35
   }
   ```
4. **Investment Calculation**: `Investment = Stock Price × Quantity` executed in Python.
5. **Total Investment Value**: Aggregated live on Dashboard and Portfolio pages.
6. **CSV and TXT File Handling**: Built-in export and import routes.
7. **Python Concepts Demonstrated**: Dictionaries, Lists, Functions, Loops, Conditionals, User Input processing, Arithmetic calculations, File streams, Exception handling.

---

## 🌐 Public Cloud Deployment Guides

### Deploying to Render
1. Push your code to a GitHub repository.
2. Create a new **Web Service** on [Render](https://render.com).
3. Connect your GitHub repository.
4. Set the build and start settings:
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
5. Click **Create Web Service**.

### Deploying to Railway
1. Sign in to [Railway](https://railway.app).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select your StockVault repository.
4. Railway will automatically detect Flask and deploy using Gunicorn.

### Deploying to PythonAnywhere
1. Sign up for a free account at [PythonAnywhere](https://www.pythonanywhere.com).
2. Open a bash console and clone your repository.
3. Create a virtual environment and install `requirements.txt`.
4. Go to the **Web** tab, add a new web app, choose **Flask**, and point to your `app.py` file.

---

## 📄 License & Disclaimer

Created as an internship project for **CodeAlpha**.  
*Disclaimer: All stock prices are simulated educational sample values. StockVault is not a financial trading platform and does not provide financial advice.*
