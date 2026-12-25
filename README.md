
# Ayojana – Event Booking & Management System

### Where Experiences Find Their Moment.

Ayojana is a web-based Event Booking & Management System that makes event discovery, ticket booking, and event management simple and convenient. Users can explore events, book tickets, view booking history, and manage their bookings, while administrators can manage events and monitor bookings through a dedicated dashboard.

---

## Live Demo

- **Frontend:** https://ayojana-frontend.onrender.com/
- **Backend API:** https://ayojana-backend.onrender.com/
- **API Documentation (Swagger):** https://ayojana-backend.onrender.com/api/docs/
- **OpenAPI Schema:** https://ayojana-backend.onrender.com/api/schema/

---

## Screenshots

### 1. Home Page
![Ayojana Home Page](screenshots/home-page.webp)

### 2. Events Listing
![Events Listing](screenshots/events-listing.webp)

### 3. User Dashboard
![User Dashboard](screenshots/user-dashboard.webp)

### 4. Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.webp)

### 5. Event Management
![Event Management](screenshots/event-management.webp)

---

## Features

### User Features

- User registration and login
- Secure authentication using JWT
- Browse available events
- View event details
- Book event tickets
- Booking confirmation with a unique booking ID
- View booking history
- Cancel eligible bookings
- Automatic ticket availability restoration after cancellation
- Forgot password and password reset functionality
- Responsive user interface

### Admin Features

- Secure admin login
- Admin dashboard
- Create new events
- Edit existing events
- Activate and deactivate events
- Manage event categories
- View and manage user bookings
- Monitor booking information
- Dashboard statistics

---

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, JavaScript |
| UI | HTML5, CSS3 |
| Backend | Python, Django |
| REST API | Django REST Framework |
| Database | PostgreSQL (Neon) |
| Authentication | JWT |
| API Testing | Postman |
| API Documentation | Swagger / OpenAPI |
| Deployment | Render |
| Version Control | Git & GitHub |

---

## Project Structure

```text
Ayojana/
│
├── backend/
│   ├── accounts/
│   ├── events/
│   ├── bookings/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   └── package.json
│
├── screenshots/
│   ├── home-page.webp
│   ├── events-listing.webp
│   ├── user-dashboard.webp
│   ├── admin-dashboard.webp
│   └── event-management.webp
│
└── README.md
```

---

## Installation & Setup

Follow these steps to run Ayojana locally.

### Prerequisites

- Python 3.10+
- Node.js and npm
- PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sarthakjejurkar7038-lab/Ayojana.git
cd Ayojana
```

### 2. Backend Setup

```bash
cd backend
```

Create and activate a virtual environment:

**Windows:**

```powershell
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and configure your environment variables:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True

DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=your_database_host
DB_PORT=5432

EMAIL_HOST_USER=your_email
EMAIL_HOST_PASSWORD=your_email_app_password

FRONTEND_URL=http://localhost:5173
```

Run migrations:

```bash
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

Backend will run at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend will run at:

`http://localhost:5173/`

---

## API Documentation

Ayojana provides REST APIs using Django REST Framework.

API documentation is available through Swagger UI and OpenAPI schema.

- **Swagger UI:** https://ayojana-backend.onrender.com/api/docs/
- **OpenAPI Schema:** https://ayojana-backend.onrender.com/api/schema/

---

## Main Modules

| Module | Description |
|---|---|
| Accounts | User registration, login and authentication |
| Events | Event creation, listing and management |
| Categories | Event category management |
| Bookings | Ticket booking and cancellation |
| Dashboard | User and admin dashboard |

---

## Security & Business Rules

- JWT-based authentication.
- Passwords are securely handled using Django authentication.
- Admin-only access to event management operations.
- Users can manage their own bookings.
- Ticket availability is validated during booking.
- Booking totals are calculated on the backend.
- Ticket availability is restored after successful cancellation.
- User roles are controlled by the backend.

---

## Deployment

The application is deployed using Render.

- Frontend hosted on Render.
- Django REST API hosted on Render.
- PostgreSQL database hosted on Neon.
- Environment variables configured for deployment.

---

## Future Enhancements

- Online payment gateway integration.
- QR code-based ticket verification.
- Email notifications for event bookings.
- Advanced event search and filtering.
- Event reviews and ratings.
- Improved analytics and reporting.

---

## Author

**Sarthak Jejurkar**

- GitHub: https://github.com/sarthakjejurkar7038-lab
- LinkedIn: https://www.linkedin.com/in/sarthak-jejurkar-6187aa315/

---

## Note

Ayojana currently uses a simulated payment flow for demonstration purposes. It does not process real financial transactions.

---

**Ayojana – Where Experiences Find Their Moment.**
