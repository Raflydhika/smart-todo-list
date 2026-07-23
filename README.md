# Smart To-Do List

Smart To-Do List adalah aplikasi manajemen tugas berbasis web yang dikembangkan sebagai implementasi penelitian ilmiah mengenai penerapan **Machine Learning** untuk membantu pengguna mengelola aktivitas akademik secara lebih efektif.

Aplikasi ini tidak hanya berfungsi sebagai media pencatatan tugas, tetapi juga menyediakan:

- 📌 Rekomendasi prioritas tugas menggunakan metode **Scoring & Sorting**
- 🤖 Prediksi durasi penyelesaian tugas menggunakan **Multiple Linear Regression**
- 📊 Pendekatan **Euclidean Distance** untuk mengatasi permasalahan **Cold Start** pada pengguna baru

---

# Features

- User Authentication (Register & Login)
- Create Task
- Edit Task
- Delete Task
- Complete Task
- Task History
- Automatic Priority Score Calculation
- Automatic Task Sorting
- Task Duration Prediction
- Cold Start Handling using Euclidean Distance

---

# System Architecture

```
Frontend (React.js)
        │
        ▼
Backend (Express.js)
        │
        ▼
Machine Learning API (FastAPI)
        │
        ▼
PostgreSQL Database
```

---

# Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast

## Backend

- Node.js
- Express.js
- PostgreSQL
- node-pg-migrate
- JWT Authentication

## Machine Learning

- Python
- FastAPI
- Scikit-Learn
- Pandas
- NumPy
- Joblib

---

# Project Structure

```
Smart-ToDo-List
│
├── Backend
│   ├── config
│   ├── controllers
│   ├── helpers
│   ├── migrations
│   ├── repositories
│   ├── routes
│   ├── services
│   └── app.js
│
├── Frontend
│   ├── src
│   ├── public
│   └── vite.config.js
│
├── Machine-Learning
│   ├── model
│   ├── scripts
│   ├── app.py
│   ├── predict.py
│   └── requirements.txt
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/<username>/<repository-name>.git

cd <repository-name>
```

---

# Backend

Masuk ke folder Backend

```bash
cd Backend
```

Install dependency

```bash
npm install
```

Buat file `.env`

```env
PGUSER=
PGHOST=
PGPASSWORD=
PGDATABASE=
PGPORT=

PORT=

JWT_SECRET=
JWT_EXPIRES_IN=

DATABASE_URL=

ML_API_URL=

CLIENT_URL=
```

Jalankan migration

```bash
npm run migrate:up
```

Jalankan backend

```bash
npm run start:dev
```

---

# Frontend

Masuk ke folder Frontend

```bash
cd Frontend
```

Install dependency

```bash
npm install
```

Jalankan

```bash
npm run dev
```

---

# Machine Learning

Masuk ke folder Machine-Learning

```bash
cd Machine-Learning
```

Buat Virtual Environment

Windows

```bash
python -m venv venv
```

Aktifkan Virtual Environment

Git Bash

```bash
source venv/Scripts/activate
```

Install dependency

```bash
pip install -r requirements.txt
```

Jalankan FastAPI

```bash
uvicorn app:app --reload
```

---

# API Overview

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /auth/register |
| POST | /auth/login |

---

## Tasks

| Method | Endpoint |
|---------|----------|
| GET | /task |
| GET | /task/sorted |
| GET | /task/history |
| GET | /task/:id |
| POST | /task |
| PUT | /task/:id |
| PATCH | /task/:id/complete |
| DELETE | /task/:id |
| DELETE | /task/history |
| DELETE | /task/history/:id |

---

# Machine Learning Workflow

1. User menginput data tugas.
2. Backend menerima data.
3. Backend mengirim request ke FastAPI.
4. FastAPI melakukan:
   - Multiple Linear Regression Prediction
   - Euclidean Distance (jika diperlukan)
5. Hasil prediksi dikirim kembali ke Backend.
6. Backend menyimpan data ke PostgreSQL.
7. Frontend menampilkan hasil prediksi kepada pengguna.

---

# Research Information

**Title**

Smart To-Do List dengan Sistem Rekomendasi dan Prediksi Waktu Penyelesaian Tugas Menggunakan Machine Learning

---

# Author

**Rafly Andhika**

Universitas Gunadarma

---

# License

Project ini dikembangkan untuk keperluan penelitian akademik.
