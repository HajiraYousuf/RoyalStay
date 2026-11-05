# RoyalStay – Full-Stack Hotel Management System

RoyalStay is a modern full-stack hotel management system designed to simplify hotel operations and improve the guest booking experience.

The application combines a responsive React frontend with a Django REST Framework backend to provide room browsing, online reservations, user authentication, and administrative management.

## ✨ Features

### Customer Features
- User registration and login
- Browse available hotel rooms
- View detailed room information
- Make room reservations
- Manage personal bookings
- View and manage user profile

### Admin Features
- Admin dashboard and statistics
- Manage hotel rooms
- View and manage bookings
- Manage registered users
- Protected admin routes and permissions

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Tailwind CSS
- Axios
- Lucide React

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT Authentication

## 📁 Project Structure

```text
RoyalStay/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── admin/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── manage.py
│   ├── config/
│   └── ...
│
└── README.md
```

*Note: Adjust the folder names above to match your actual project structure.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/HajiraYousuf/RoyalStay-Hotel-Management-System.git
cd RoyalStay-Hotel-Management-System
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the Django server:

```bash
python manage.py runserver
```

## 🔐 Authentication

RoyalStay uses JWT authentication to secure API requests and protect administrator functionality.

- Customers can access their own bookings.
- Administrators can manage hotel resources.
- Protected routes restrict unauthorized access.

## 🎨 Design

RoyalStay features a clean and responsive interface with a luxury-inspired color palette:

- Forest Green
- Warm Gold
- Cream and White

## 👩‍💻 Developer

**Hajira Yousuf Ali**

Software Engineering Student | Full-Stack Web Developer

- GitHub: [@HajiraYousuf](https://github.com/HajiraYousuf)
- LinkedIn: [Hajira Yousuf](https://linkedin.com/in/hajira-yousuf/)

---

**RoyalStay – Making Hotel Management Simpler.**