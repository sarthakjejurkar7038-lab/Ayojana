# Ayojana – Database Schema Documentation

## 1. Project Information

- **Project Name:** Ayojana – Event Booking & Management System
- **Backend:** Python, Django, Django REST Framework
- **Database:** PostgreSQL (Neon)
- **ORM:** Django ORM

## 2. Database Tables

The system contains five main application entities:

1. User
2. EventCategory
3. Event
4. Booking
5. ContactMessage

## 3. Table Structures

### 3.1 User

| Field | Data Type | Key / Constraint |
|---|---|---|
| id | Integer | Primary Key |
| username | String | Unique |
| email | Email | — |
| password | String | Hashed password |
| role | String (max 10) | Default: user |
| phone | String (max 15) | Nullable, Blank |

**Description:** Stores registered users and administrators.

### 3.2 EventCategory

| Field | Data Type | Key / Constraint |
|---|---|---|
| id | Integer | Primary Key |
| name | String (max 100) | Unique |
| description | Text | Blank allowed |
| created_at | DateTime | Auto-generated |

**Description:** Stores event categories.

### 3.3 Event

| Field | Data Type | Key / Constraint |
|---|---|---|
| id | Integer | Primary Key |
| title | String (max 200) | — |
| description | Text | — |
| category_id | Integer | Foreign Key |
| event_date | Date | — |
| event_time | Time | — |
| venue | String (max 255) | — |
| location | String (max 255) | — |
| ticket_price | Decimal (10,2) | Default: 0 |
| total_capacity | Positive Integer | — |
| available_tickets | Positive Integer | — |
| image | URL | Nullable, Blank |
| is_active | Boolean | Default: True |
| created_by_id | Integer | Foreign Key, Nullable |
| created_at | DateTime | Auto-generated |
| updated_at | DateTime | Auto-updated |

**Description:** Stores event information, ticket availability, pricing and event creator details.

### 3.4 Booking

| Field | Data Type | Key / Constraint |
|---|---|---|
| id | Integer | Primary Key |
| booking_id | String (max 20) | Unique |
| user_id | Integer | Foreign Key |
| event_id | Integer | Foreign Key |
| quantity | Positive Integer | — |
| total_amount | Decimal (10,2) | — |
| status | String (max 15) | Default: confirmed |
| booked_at | DateTime | Auto-generated |

**Description:** Stores ticket booking details, booking status and total amount.

### 3.5 ContactMessage

| Field | Data Type | Key / Constraint |
|---|---|---|
| id | Integer | Primary Key |
| name | String (max 100) | — |
| email | Email | — |
| subject | String (max 200) | — |
| message | Text | — |
| created_at | DateTime | Auto-generated |

**Description:** Stores messages submitted through the Contact Us form.

## 4. Database Relationships

| Parent Table | Child Table | Relationship |
|---|---|---|
| User | Event | One-to-Many |
| User | Booking | One-to-Many |
| EventCategory | Event | One-to-Many |
| Event | Booking | One-to-Many |

ContactMessage is independent and has no Foreign Key relationship.

## 5. Foreign Key Rules

- Event.category_id → EventCategory.id (PROTECT)
- Event.created_by_id → User.id (SET_NULL)
- Booking.user_id → User.id (CASCADE)
- Booking.event_id → Event.id (PROTECT)

## 6. Important Constraints

- User roles: Admin and User.
- Event category names must be unique.
- Booking IDs must be unique.
- Ticket quantity must be a positive integer.
- Ticket price and total amount use decimal precision.
- Event capacity and available tickets use positive integers.

## 7. Conclusion

The Ayojana database structure supports user authentication, event management, event categorization, ticket booking and contact message management using PostgreSQL and Django ORM.