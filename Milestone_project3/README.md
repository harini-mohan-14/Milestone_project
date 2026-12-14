# Task Management System

## Project Description

A Task Management System built using Node.js, Express.js, MongoDB and Mongoose.

This application allows users to create, view, update, delete, search and filter tasks. It also provides task summary details based on task status.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Express.js
- Postman
- Git and GitHub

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

## Features

- Create new tasks.
- Retrieve all tasks.
- Retrieve a specific task by ID.
- Update existing tasks.
- Delete tasks.
- Filter tasks by status.
- Filter tasks by priority.
- Search tasks by title.
- Sort tasks by creation date or due date.
- View task summary counts.
- MongoDB Atlas database integration.
- Error handling and validation.

## Task Fields

| Field | Description |
|---|---|
| _id | Unique task ID |
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task deadline |
| createdAt | Task creation date |
| updatedAt | Last update date |

## Installation

1. Clone the repository:

```bash
git clone https://github.com/harini-mohan-14/Milestone_project.git
```

2. Navigate to the project folder:

```bash
cd Milestone_project3
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root directory.

5. Configure the environment variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000


