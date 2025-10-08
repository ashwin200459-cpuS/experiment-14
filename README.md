# Student Management System

Simple Student Management System using Node.js, Express and MongoDB (Mongoose).

## Setup

1. Install dependencies:
```
npm install
```

2. Make sure MongoDB is running and `.env` has the correct `MONGODB_URI`.

3. Start the server:
```
npm start
# or during development
npm run dev
```

## API Endpoints

- `POST /api/students` — create a student
- `GET /api/students` — get all students
- `GET /api/students/:id` — get student by id
- `PUT /api/students/:id` — update student by id
- `DELETE /api/students/:id` — delete student by id
