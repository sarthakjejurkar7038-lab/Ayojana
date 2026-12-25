# Ayojana – Event Booking & Management System

### Where Experiences Find Their Moment.

Ayojana is a full-stack web-based Event Booking & Management System developed to simplify event discovery, ticket booking, and event administration.

The platform allows users to explore available events, view event details, book tickets, track their bookings, and cancel eligible reservations. Administrators can manage events, categories, and bookings through a dedicated admin dashboard.

Ayojana provides a responsive user interface, RESTful APIs, JWT-based authentication, and PostgreSQL database integration.

---

## Live Demo

| Service | Link |
|---|---|
| Frontend Application | https://ayojana-frontend.onrender.com/ |
| Backend API | https://ayojana-backend.onrender.com/ |
| Swagger API Documentation | https://ayojana-backend.onrender.com/api/docs/ |
| OpenAPI Schema | https://ayojana-backend.onrender.com/api/schema/ |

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

- User registration and login.
- JWT-based authentication.
- Browse available events.
- View event details and information.
- Book event tickets.
- Booking confirmation with a unique booking ID.
- View personal booking history.
- Cancel eligible bookings.
- Automatic ticket availability restoration after successful cancellation.
- Forgot password and email-based password reset.
- Responsive user interface.

### Admin Features

- Secure admin authentication.
- Dedicated admin dashboard.
- Create new events.
- Edit existing event details.
- Activate and deactivate events.
- Manage event categories.
- View and manage user bookings.
- Monitor booking details and statistics.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| UI Development | HTML5, CSS3 |
| Backend | Python, Django |
| API Framework | Django REST Framework |
| Database | PostgreSQL (Neon) |
| Authentication | JSON Web Token (JWT) |
| API Testing | Postman |
| API Documentation | Swagger / OpenAPI |
| Deployment | Render |
| Version Control | Git, GitHub |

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

Follow these steps to run the project locally.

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

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```powershell
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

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

Run database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend URL:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory from the project root:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173/`

---

## API Documentation

Ayojana uses Django REST Framework to provide RESTful APIs for authentication, event management, and ticket booking.

Interactive API documentation is available through Swagger UI.

- **Swagger UI:** https://ayojana-backend.onrender.com/api/docs/
- **OpenAPI Schema:** https://ayojana-backend.onrender.com/api/schema/

---

## Main Application Modules

| Module | Description |
|---|---|
| Accounts | User registration, login, authentication and password reset |
| Events | Event creation, listing, editing and management |
| Categories | Event category management |
| Bookings | Ticket booking, booking history and cancellation |
| Dashboard | User dashboard and admin dashboard |

---

## Security & Business Logic

- JWT-based authentication for protected API operations.
- Passwords handled securely through Django authentication.
- Admin-only permissions for event management.
- Users can access and manage their own bookings.
- Ticket availability is validated during booking.
- Booking totals are calculated on the backend.
- Ticket availability is restored after successful cancellation.
- User roles are controlled and validated by the backend.

---

## Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Render |
| Backend | Render |
| PostgreSQL Database | Neon |

Environment variables are configured separately for the deployed frontend and backend.

---

## Future Enhancements

- Integration with a real online payment gateway.
- QR code-based ticket verification.
- Email notifications for booking confirmations.
- Advanced event search and filtering.
- Event reviews and ratings.
- Enhanced analytics and reporting.

---

## Author

**Sarthak Jejurkar**

- GitHub: https://github.com/sarthakjejurkar7038-lab
- LinkedIn: https://www.linkedin.com/in/sarthak-jejurkar-6187aa315/

---

## Note

Ayojana currently uses a simulated payment flow for demonstration purposes. No real financial transactions are processed.

---

**Ayojana – Where Experiences Find Their Moment.**
