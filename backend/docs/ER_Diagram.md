
```mermaid
erDiagram
    USER ||--o{ EVENT : creates
    USER ||--o{ BOOKING : makes
    EVENT_CATEGORY ||--o{ EVENT : contains
    EVENT ||--o{ BOOKING : receives

    USER {
        int id PK
        string username
        string email
        string password
        string role
        string phone
    }

    EVENT_CATEGORY {
        int id PK
        string name
        text description
        datetime created_at
    }

    EVENT {
        int id PK
        string title
        text description
        int category_id FK
        date event_date
        time event_time
        string venue
        string location
        decimal ticket_price
        int total_capacity
        int available_tickets
        string image
        boolean is_active
        int created_by_id FK
        datetime created_at
        datetime updated_at
    }

    BOOKING {
        int id PK
        string booking_id
        int user_id FK
        int event_id FK
        int quantity
        decimal total_amount
        string status
        datetime booked_at
    }

    CONTACT_MESSAGE {
        int id PK
        string name
        string email
        string subject
        text message
        datetime created_at
    }
```
