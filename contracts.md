# API Contracts - 8Dental Website

## Currently Mocked Data (frontend/src/mock.js)

### 1. Services Data
- Static array of 6 dental services with images
- **Action**: Keep as static data (no backend needed)

### 2. Team Members Data
- Static array of 3 dentists
- **Action**: Keep as static data (no backend needed)

### 3. Testimonials Data
- Static array of 3 testimonials
- **Action**: Keep as static data (no backend needed)

### 4. Appointments
- Currently using `saveAppointment()` function with local storage simulation
- **Action**: Replace with backend API

### 5. Contact Form
- Currently logs to console
- **Action**: Replace with backend API

---

## Backend Implementation Plan

### Database Models

#### 1. Appointment Model
```python
{
    "_id": ObjectId,
    "name": string (required),
    "email": string (required),
    "phone": string (required),
    "service": string (required),
    "date": string (required),
    "time": string (required),
    "message": string (optional),
    "status": string (default: "pending"),
    "created_at": datetime
}
```

#### 2. Contact Model
```python
{
    "_id": ObjectId,
    "name": string (required),
    "email": string (required),
    "phone": string (optional),
    "subject": string (required),
    "message": string (required),
    "status": string (default: "unread"),
    "created_at": datetime
}
```

---

## API Endpoints

### Appointments

**POST /api/appointments**
- Create new appointment
- Request Body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "(555) 123-4567",
    "service": "General Checkup",
    "date": "2024-12-20",
    "time": "10:00 AM",
    "message": "Optional message"
  }
  ```
- Response:
  ```json
  {
    "id": "...",
    "status": "pending",
    "message": "Appointment booked successfully"
  }
  ```

**GET /api/appointments**
- Get all appointments (for admin/future use)
- Response: Array of appointments

**GET /api/appointments/{id}**
- Get specific appointment
- Response: Single appointment object

### Contact Submissions

**POST /api/contact**
- Submit contact form
- Request Body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "(555) 123-4567",
    "subject": "Inquiry",
    "message": "Message content"
  }
  ```
- Response:
  ```json
  {
    "id": "...",
    "message": "Message sent successfully"
  }
  ```

**GET /api/contact**
- Get all contact submissions (for admin/future use)
- Response: Array of contacts

---

## Frontend Integration Changes

### Files to Update:

1. **src/pages/Appointment.jsx**
   - Remove: `import { saveAppointment } from '../mock';`
   - Add: axios POST call to `/api/appointments`
   - Update: handleSubmit function

2. **src/pages/Contact.jsx**
   - Remove: console.log mock
   - Add: axios POST call to `/api/contact`
   - Update: handleSubmit function

3. **src/mock.js**
   - Remove: `mockAppointments`, `saveAppointment` function
   - Keep: Static data (services, team, testimonials)

---

## Implementation Steps

1. ✅ Create MongoDB models in backend
2. ✅ Create API endpoints in server.py
3. ✅ Test backend with curl
4. ✅ Update frontend to use real APIs
5. ✅ Remove mock functions
6. ✅ Test end-to-end flow

---

## Error Handling

- Validation errors: 422 status with error details
- Database errors: 500 status with generic message
- Success responses: 200/201 status with data
- Frontend: Display user-friendly toast messages
