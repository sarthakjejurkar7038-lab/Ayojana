# Ayojana – Event Booking & Management System

**Where Experiences Find Their Moment.**

Ayojana is a web-based Event Booking & Management System designed to make event discovery, ticket booking, and event administration simple and convenient. Users can explore events, book tickets, manage their bookings, and recover their passwords. Administrators can manage events, monitor bookings, and view dashboard statistics.

## Features

### User Features
- User registration and secure login.
- Browse and explore available events.
- View event details, dates, venues, and ticket prices.
- Book event tickets with quantity selection.
- Automatic booking ID generation.
- Booking confirmation.
- View booking history and manage bookings.
- Cancel bookings and restore ticket availability.
- Forgot password and email-based password reset.

### Admin Features
- Secure administrator login.
- Admin dashboard with statistics.
- Create, update, and deactivate events.
- Manage event categories.
- View and manage bookings.
- Monitor users, events, bookings, and revenue.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL |
| Authentication | JWT |
| API Testing | Postman |
| API Documentation | Swagger / OpenAPI |
| Version Control | Git and GitHub |

## Project Structure

```text
Ayojana/
│
├── backend/
│   ├── accounts/
│   ├── bookings/
│   ├── events/
│   ├── config/
│   ├── manage.py
│   └── schema.yml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sarthakjejurkar7038-lab/Ayojana.git
cd Ayojana
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers psycopg[binary] drf-spectacular python-dotenv
```

Create a `.env` file inside the backend folder and configure your database and email credentials:

```env
DB_NAME=ayojana_db
DB_USER=postgres
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432

EMAIL_HOST_USER=your_gmail@gmail.com
EMAIL_HOST_PASSWORD=your_gmail_app_password
```

Create the PostgreSQL database named `ayojana_db`.

Run migrations:

```bash
python manage.py migrate
```

Create an administrator:

```bash
python manage.py createsuperuser
```

Start the backend:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

Django Admin: `http://127.0.0.1:8000/admin/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173/`

## API Documentation

API documentation is available through Swagger:

`http://127.0.0.1:8000/api/docs/`

OpenAPI schema:

`http://127.0.0.1:8000/api/schema/`

## Main Modules

- **Accounts:** Registration, authentication, user profiles, password recovery.
- **Events:** Event categories, event creation, updates, and event listing.
- **Bookings:** Ticket booking, booking history, cancellation, and availability management.
- **Dashboard:** Admin statistics and booking management.

## Security and Booking Rules

- JWT-based authentication.
- Role-based access for Admin and User.
- Passwords are securely handled by Django.
- Booking availability is checked before confirmation.
- Ticket availability is restored when a booking is cancelled.
- Password reset links are sent through email.
- Payment functionality is simulated; no real payment gateway is integrated.

## Future Enhancements

- Online payment gateway integration.
- QR-code-based ticket verification.
- Event reviews and ratings.
- Event reminders and notifications.
- Advanced analytics and reporting.

## Repository

GitHub: https://github.com/sarthakjejurkar7038-lab/Ayojana

---

**Ayojana – Where Experiences Find Their Moment.**
