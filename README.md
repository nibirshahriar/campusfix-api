# CampusFix API

CampusFix is a RESTful API for managing university maintenance complaints. It allows users to create, view, update, delete, filter, assign, and track maintenance complaints.

## Features

- Create new complaints
- Retrieve all complaints
- Retrieve a complaint by ID
- Update complaint information
- Delete complaints
- Filter complaints by category, priority, status, and location
- Assign complaints to maintenance staff
- View complaint statistics
- Input validation and error handling
- Supabase PostgreSQL database integration

## Tech Stack

- Node.js
- Express.js
- Supabase (PostgreSQL)
- JavaScript
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/db-check` | Check database connection |
| POST | `/api/complaints` | Create a complaint |
| GET | `/api/complaints` | Get all complaints |
| GET | `/api/complaints/:id` | Get complaint by ID |
| PATCH | `/api/complaints/:id` | Update a complaint |
| DELETE | `/api/complaints/:id` | Delete a complaint |
| GET | `/api/complaints/filter` | Filter complaints |
| GET | `/api/complaints/stats` | Get complaint statistics |
| PATCH | `/api/complaints/:id/assign` | Assign complaint to staff |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd campusfix-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Never commit your `.env` file or expose your Supabase secret key.

### 5. Run the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API will run at:

`http://localhost:5000`

## Example API Request

Create a complaint:

**POST** `/api/complaints`

```json
{
  "title": "Classroom fan not working",
  "description": "The ceiling fan is not working properly.",
  "category": "electrical",
  "location": "CSE Building",
  "priority": "high"
}
```

## Database

CampusFix uses Supabase PostgreSQL to store complaint records.

## Testing

API endpoints were tested using Postman, including validation and error-handling scenarios.

## Author

CampusFix API - University Maintenance Complaint Management System