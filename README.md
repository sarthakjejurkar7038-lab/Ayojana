# Ayojana – Event Booking & Management System

**Where Experiences Find Their Moment.**

Ayojana is a full-stack web-based Event Booking & Management System designed to simplify event discovery, ticket booking, and event administration.

Users can explore events, book tickets, manage their bookings, and recover their passwords. Administrators can manage events, categories, bookings, and monitor platform statistics through an admin dashboard.

## Live Application

| Resource | Link |
|---|---|
| Live Frontend | https://ayojana-frontend.onrender.com/ |
| Backend API | https://ayojana-backend.onrender.com/ |
| Swagger API Documentation | https://ayojana-backend.onrender.com/api/docs/ |
| OpenAPI Schema | https://ayojana-backend.onrender.com/api/schema/ |
| GitHub Repository | https://github.com/sarthakjejurkar7038-lab/Ayojana |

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

## Features

### User Features

- User registration and secure login.
- JWT-based authentication.
- Browse and explore available events.
- View event details, dates, venues, locations, and ticket prices.
- Book event tickets with quantity selection.
- Automatic unique booking ID generation.
- Booking confirmation.
- View booking history and booking details.
- Cancel bookings and restore ticket availability.
- Forgot password and email-based password reset.
- Responsive interface for desktop and mobile devices.

### Admin Features

- Secure administrator login.
- Admin dashboard with platform statistics.
- Create, update, and deactivate events.
- Manage event categories.
- View and manage user bookings.
- Monitor events, bookings, users, and revenue.
- Manage event availability and ticket capacity.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL (Neon) |
| Authentication | JWT, Simple JWT |
| API Communication | Axios, REST API |
| API Testing | Postman |
| API Documentation | Swagger / OpenAPI |
| Deployment | Render |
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
│   ├── requirements.txt
│   └── schema.yml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
├── screenshots/
│   ├── home-page.webp
│   ├── events-listing.webp
│   ├── user-dashboard.webp
│   ├── admin-dashboard.webp
│   └── event-management.webp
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

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

Example configuration:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True

DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432

EMAIL_HOST_USER=your_gmail@gmail.com
EMAIL_HOST_PASSWORD=your_gmail_app_password

FRONTEND_URL=http://localhost:5173
```

Configure your PostgreSQL database and environment variables according to the Django settings.

Run database migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the backend server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

Django Admin: `http://127.0.0.1:8000/admin/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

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

Start the frontend development server:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

## API Documentation

The backend provides interactive API documentation through Swagger.

- **Swagger UI:** `/api/docs/`
- **OpenAPI Schema:** `/api/schema/`
- **ReDoc:** `/api/redoc/`

For local development, access these endpoints through:

`http://127.0.0.1:8000`

## Main Modules

### 1. Accounts Module
- User registration and login.
- JWT authentication.
- User profiles and role management.
- Forgot password and password reset.

### 2. Events Module
- Event categories.
- Event creation and management.
- Event listing and details.
- Event activation and deactivation.

### 3. Bookings Module
- Ticket booking and confirmation.
- Unique booking identification.
- Booking history.
- Booking cancellation.
- Ticket availability management.

### 4. Dashboard Module
- Admin dashboard statistics.
- Event management.
- Booking management.
- Revenue monitoring.

## Security and Business Rules

- JWT-based authentication.
- Role-based access control for Admin and User.
- Passwords are securely hashed using Django.
- Event creation and management are restricted to administrators.
- Ticket availability is validated before booking confirmation.
- Booking quantities and total prices are validated by the backend.
- Ticket availability is restored when a booking is cancelled.
- Password reset links are sent through email.
- Payment functionality is simulated; no real payment gateway is integrated.

## Deployment

The application is deployed using Render and Neon PostgreSQL.

- React frontend hosted as a Render Static Site.
- Django backend hosted as a Render Web Service.
- PostgreSQL database hosted on Neon.
- Environment variables configured separately for deployment.

## Future Enhancements

- Online payment gateway integration.
- QR-code-based ticket verification.
- Event reviews and ratings.
- Event reminders and notifications.
- Advanced analytics and reporting.

## Author

**Sarthak Jejurkar**

- GitHub: https://github.com/sarthakjejurkar7038-lab
- LinkedIn: https://www.linkedin.com/in/sarthak-jejurkar-6187aa315/

---

**Ayojana – Where Experiences Find Their Moment.**
