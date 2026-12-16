# VLSI LearnHub — Complete VLSI & Chip Design Learning Portal

**Learn • Design • Practice • Innovate**

A complete full-stack web platform tailored specifically for **Second-Year Engineering Students** preparing for careers in **VLSI Design, RTL Coding, Design Verification (DV), Physical Design (PD), FPGA Engineering, and DFT**.

---

## Technology Stack

- **Frontend:** HTML5, CSS3 (dark navy glassmorphism, cyan/electric-blue/purple gradients, SVG circuits), Vanilla JavaScript, Lucide Icons
- **Backend:** Python 3.11+, FastAPI, REST APIs, Pydantic, JWT (`python-jose`), bcrypt password hashing (`passlib`)
- **Database:** MySQL 8.0 (`vlsi_learnhub`, compatible with MySQL Workbench 8.0, SQLAlchemy + PyMySQL)
- **HDL Simulation:** Real Icarus Verilog (`iverilog` + `vvp`) subprocess execution in isolated temp sandboxes with 5s timeout (honestly detects missing simulator without fake pass results)

---

## Project Folder Structure

```text
vlsi-learnhub/
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── roadmap.html
│   ├── modules.html
│   ├── coding-practice.html
│   ├── projects.html
│   ├── quizzes.html
│   ├── resources.html
│   ├── career.html
│   ├── css/
│   │   ├── style.css
│   │   └── coding.css
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── main.js
│   │   ├── diagrams.js
│   │   ├── index.js
│   │   ├── dashboard.js
│   │   ├── roadmap.js
│   │   ├── modules.js
│   │   ├── coding.js
│   │   ├── projects.js
│   │   ├── quizzes.js
│   │   ├── resources.js
│   │   └── career.js
│   └── assets/
│       └── chip-hero.svg
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── requirements.txt
│   ├── .env
│   ├── models/
│   ├── schemas/
│   ├── routers/
│   ├── services/
│   └── security/
├── database/
│   └── database.sql
└── README.md
```

---

## Setup & Local Execution

### 1. MySQL Database Setup (Optional Manual Step / Auto-Created on Start)
You can open `database/database.sql` in **MySQL Workbench** and execute it directly, **or** let the FastAPI backend create `vlsi_learnhub`, all 15 relational tables, and seed all 9 modules (62 lessons), 13 Verilog challenges, 14 mini projects, 6 quizzes (60 MCQs), 8 achievements, and 24 curated resources automatically at startup.

Update `backend/.env` if your MySQL credentials differ:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vlsi_learnhub
DB_USER=root
DB_PASSWORD=Root@123
SECRET_KEY=vlsi_learnhub_super_secret_jwt_key_2026
APP_PORT=8001
```

### 2. Install Python Dependencies & Start FastAPI
```bash
cd vlsi-learnhub/backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/macOS:
# source venv/bin/activate
pip install -r requirements.txt
python main.py
```

Open in your browser:
- Portal Homepage: `http://127.0.0.1:8001/index.html`
- Swagger API Docs: `http://127.0.0.1:8001/docs`

### 3. Optional: Install Icarus Verilog for Live HDL Simulation
- **Windows:** Install from https://bleyer.org/icarus/ and enable *"Add executable folder(s) to PATH"*.
- **Ubuntu/Debian:** `sudo apt install iverilog`
- **macOS:** `brew install icarus-verilog`

If Icarus Verilog is not installed, `coding-practice.html` clearly reports the setup requirement without fabricating simulation pass/fail results.

