# Task Management System

## Project Description
A Task Management System built using Node.js, Express.js, MongoDB and Mongoose. This application allows users to create, view, update, delete, search and filter tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Project Structure

```text
Milestone_project3/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation

1. Clone the repository.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure:

```env
MONGO_URI=mongodb://127.0.0.1:27017/task_management
PORT=5000
```

5. Start the application:

```bash
npm start
```

For development:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/summary` | Get task summary |

## Task Fields

- title: Task title (required)
- description: Task description
- status: Pending, In Progress, Completed
- priority: Low, Medium, High
- dueDate: Task deadline
- createdAt: Creation timestamp
- updatedAt: Last update timestamp

## Additional Features

- Filter tasks by status.
- Filter tasks by priority.
- Search tasks by title.
- Sort tasks by creation date or due date.
- View task summary counts.

## Testing

All API endpoints are tested using Postman.

## Environment Variables

The `.env` file contains local configuration. Do not upload it to GitHub. Use `.env.example` as a template.

## Author

Student Project - Milestone Project 3
