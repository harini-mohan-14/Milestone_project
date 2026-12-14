# Task Management System

## Project Description

A Task Management System built using Node.js, Express.js, MongoDB and Mongoose.

This application allows users to create, view, update, delete, search and filter tasks. It also provides task summary details based on task status.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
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
- Filter tasks by priority