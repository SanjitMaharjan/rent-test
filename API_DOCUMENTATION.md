# Rent Sathi Nepal API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## Authentication APIs (`/api/auth`)

### 1. Register User
**POST** `/api/auth/register`

- **Auth Required**: No
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9841234567",
  "password": "password123"
}
```

- **Response** (201):
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "jwt_token_here"
}
```

---

### 2. Login User
**POST** `/api/auth/login`

- **Auth Required**: No
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

- **Response** (200):
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "CUSTOMER",
  "token": "jwt_token_here"
}
```

---

### 3. Get Current User Profile
**GET** `/api/auth/me`

- **Auth Required**: Yes
- **Response** (200): Returns complete user object with all fields

---

## Listing APIs (`/api/listings`)

### 1. Get All Listings
**GET** `/api/listings`

- **Auth Required**: No
- **Query Parameters** (all optional):
  - `city` - Filter by city
  - `category` - Filter by category (room, vehicle, service)
  - `minPrice` - Minimum price
  - `maxPrice` - Maximum price
  - `search` - Search by title

- **Response** (200):
```json
{
  "success": true,
  "message": "Listings fetched",
  "data": [
    {
      "_id": "listing_id",
      "owner_id": {
        "_id": "owner_id",
        "name": "Owner Name",
        "is_verified_owner": true
      },
      "title": "Room in Thamel",
      "description": "Nice room",
      "category": "room",
      "price": 12000,
      "price_unit": "per_month",
      "city": "Kathmandu",
      "area": "Thamel",
      "images": [],
      "status": "active",
      "createdAt": "2026-06-14T..."
    }
  ]
}
```

---

### 2. Get Listing by ID
**GET** `/api/listings/:id`

- **Auth Required**: No
- **Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "listing_id",
    "owner_id": {
      "_id": "owner_id",
      "name": "Owner Name",
      "profile_photo": "url",
      "is_verified_owner": true,
      "trust_score": 4.5
    },
    "title": "Room in Thamel",
    "description": "Nice room with wifi",
    "category": "room",
    "price": 12000,
    "price_unit": "per_month",
    "city": "Kathmandu",
    "area": "Thamel",
    "images": [],
    "status": "active",
    "roomDetails": {
      "bedrooms": 1,
      "bathrooms": 1,
      "wifi": true
    }
  }
}
```

---

### 3. Create Listing
**POST** `/api/listings`

- **Auth Required**: Yes
- **Body**:
```json
{
  "title": "2BHK Apartment",
  "description": "Spacious apartment with modern amenities",
  "category": "room",
  "price": 18000,
  "price_unit": "per_month",
  "city": "Pokhara",
  "area": "Lakeside"
}
```

- **Response** (201): Returns created listing object

---

### 4. Delete Listing
**DELETE** `/api/listings/:id`

- **Auth Required**: Yes (Owner only)
- **Response** (200):
```json
{
  "message": "Listing removed"
}
```

---

### 5. Seed Dummy Data
**GET** `/api/listings/seed`

- **Auth Required**: No
- **Response** (200):
```json
{
  "message": "Dummy data inserted"
}
```

---

## Booking APIs (`/api/bookings`)

### 1. Create Booking
**POST** `/api/bookings`

- **Auth Required**: Yes
- **Body**:
```json
{
  "listing_id": "listing_id",
  "start_date": "2026-07-01",
  "end_date": "2026-07-30",
  "message": "Looking to rent for a month"
}
```

- **Response** (201):
```json
{
  "success": true,
  "data": {
    "_id": "booking_id",
    "listing_id": "listing_id",
    "user_id": "user_id",
    "owner_id": "owner_id",
    "start_date": "2026-07-01",
    "end_date": "2026-07-30",
    "total_amount": 360000,
    "advance_amount": 108000,
    "status": "pending",
    "message": "Looking to rent for a month",
    "createdAt": "2026-06-14T..."
  }
}
```

---

### 2. Get My Bookings (Tenant)
**GET** `/api/bookings/my`

- **Auth Required**: Yes
- **Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "_id": "booking_id",
      "listing_id": {
        "_id": "listing_id",
        "title": "Room",
        "city": "Kathmandu",
        "area": "Thamel",
        "price": 12000,
        "images": []
      },
      "owner_id": {
        "name": "Owner Name"
      },
      "status": "pending",
      "total_amount": 360000
    }
  ]
}
```

---

### 3. Get Owner Bookings
**GET** `/api/bookings/owner`

- **Auth Required**: Yes
- **Response** (200): Returns bookings where user is the owner with populated listing and user details

---

### 4. Update Booking Status
**PUT** `/api/bookings/:id/status`

- **Auth Required**: Yes (Owner only)
- **Body**:
```json
{
  "status": "accepted"
}
```
- **Valid Status Values**: `accepted`, `rejected`

- **Response** (200):
```json
{
  "success": true,
  "data": {
    "_id": "booking_id",
    "status": "payment_pending",
    "...": "other fields"
  }
}
```

---

### 5. Pay Advance Payment
**PUT** `/api/bookings/:id/pay`

- **Auth Required**: Yes (Tenant only)
- **Body**:
```json
{
  "method": "esewa"
}
```
- **Valid Methods**: `esewa`, `khalti`, `cash`

- **Response** (200):
```json
{
  "success": true,
  "message": "Payment of Rs 108000 via esewa confirmed",
  "data": {
    "_id": "booking_id",
    "status": "confirmed",
    "advance_amount": 108000,
    "...": "other fields"
  }
}
```

---

## Review APIs (`/api/reviews`)

### 1. Create Review
**POST** `/api/reviews`

- **Auth Required**: Yes
- **Body**:
```json
{
  "rental_id": "listing_id",
  "rating": 4,
  "comment": "Great place, very clean!"
}
```

- **Response** (201):
```json
{
  "success": true,
  "message": "Review submitted",
  "data": {
    "_id": "review_id",
    "rental_id": "listing_id",
    "user_id": "user_id",
    "rating": 4,
    "comment": "Great place, very clean!",
    "is_deleted": false,
    "createdAt": "2026-06-14T..."
  }
}
```

---

### 2. Get Reviews for Listing
**GET** `/api/reviews/rental/:rentalId`

- **Auth Required**: No
- **Response** (200):
```json
{
  "success": true,
  "data": [
    {
      "_id": "review_id",
      "rental_id": "listing_id",
      "user_id": "user_id",
      "rating": 4,
      "comment": "Great place!",
      "is_deleted": false,
      "createdAt": "2026-06-14T..."
    }
  ]
}
```

---

### 3. Get My Reviews
**GET** `/api/reviews/my`

- **Auth Required**: Yes
- **Response** (200): Returns current user's reviews

---

### 4. Update Review
**PUT** `/api/reviews/:id`

- **Auth Required**: Yes
- **Body**:
```json
{
  "rating": 5,
  "comment": "Updated comment"
}
```

- **Response** (200):
```json
{
  "success": true,
  "message": "Review updated",
  "data": {
    "_id": "review_id",
    "rating": 5,
    "comment": "Updated comment",
    "...": "other fields"
  }
}
```

---

### 5. Delete Review
**DELETE** `/api/reviews/:id`

- **Auth Required**: Yes
- **Response** (200):
```json
{
  "success": true,
  "message": "Review deleted"
}
```

---

### 6. Get All Reviews (Admin)
**GET** `/api/reviews/admin/all`

- **Auth Required**: Yes (Admin only)
- **Response** (200): Returns all reviews

---

### 7. Hide Review (Admin)
**PATCH** `/api/reviews/admin/:id/hide`

- **Auth Required**: Yes (Admin only)
- **Response** (200):
```json
{
  "success": true,
  "message": "Review hidden successfully",
  "data": { "review_object": "" }
}
```

---

### 8. Restore Review (Admin)
**PATCH** `/api/reviews/admin/:id/restore`

- **Auth Required**: Yes (Admin only)
- **Response** (200):
```json
{
  "success": true,
  "message": "Review restored successfully",
  "data": { "review_object": "" }
}
```

---

## Other Routes

### 1. Root Endpoint
**GET** `/`

- **Response**: "Rent Sathi Nepal API Running"

---

### 2. Homepage
**GET** `/homepage`

- **Response**: "This is homepage"

---

### 3. Contact Page
**GET** `/contact`

- **Response**: "This is contact us page"

---

## Constants & Enums

### Booking Statuses
- `pending` - User just sent request
- `accepted` - Owner accepted the booking request
- `rejected` - Owner rejected the booking request
- `payment_pending` - Booking accepted, waiting for payment
- `confirmed` - Payment confirmed
- `completed` - Rental period is over
- `cancelled` - User cancelled the booking

### User Roles
- `CUSTOMER` - Default role for new users
- `OWNER` - User who lists properties/items
- `ADMIN` - Administrator with special permissions

### Listing Categories
- `room` - Room rental
- `vehicle` - Vehicle rental
- `service` - Service listings

### Price Units
- `per_hour` - Hourly pricing
- `per_day` - Daily pricing
- `per_month` - Monthly pricing
- `per_year` - Yearly pricing

### Listing Status
- `active` - Listing is available
- `inactive` - Listing is temporarily unavailable
- `removed` - Listing has been deleted

---

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

The token is obtained from the login or register endpoint.

---

## Error Handling

### Common Error Responses

**400 Bad Request**
```json
{
  "message": "Please fill all fields"
}
```

**401 Unauthorized**
```json
{
  "message": "Invalid email or password"
}
```

**403 Forbidden**
```json
{
  "message": "Not your listing" / "Not your booking"
}
```

**404 Not Found**
```json
{
  "message": "Listing not found" / "User not found" / "Booking not found"
}
```

**500 Internal Server Error**
```json
{
  "message": "Server error"
}
```

---

## Notes

- All timestamps are in ISO 8601 format
- Prices are in Nepali Rupees (NPR)
- Advance payment is 30% of total amount
- Reviews support soft delete (admin can restore deleted reviews)
- User verification status is checked on owner profile

