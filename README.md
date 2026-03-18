# Task Management App (Full Stack)

A full-stack Task Management application built using **Node.js, Express, MongoDB, and Vanilla JavaScript**.
This app allows users to create, view, delete, and track tasks with real-time database storage.

---

## Features

* Add tasks (stored in MongoDB)
* View all tasks (fetched from backend)
* Delete tasks from database
* Mark tasks as completed (UI)
* Progress bar (task completion tracking)
* Due date reminder (browser notification)
* Auto-load tasks on page refresh

---

## Project Structure

task-manager/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
│       └── bg2.png
│
└── package.json

---

##  Technologies Used

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla)
* Fetch API

---

## Setup Instructions

### Clone Repository

git clone https://github.com/your-username/task-manager.git
cd task-manager

---

### Install Backend Dependencies

cd backend
npm install

---

### Start MongoDB

Make sure MongoDB is running locally:
mongodb://127.0.0.1:27017/taskdb

---

### Run Backend Server

node server.js

Server runs at:
http://localhost:5000

---

### Run Frontend

Open this file in browser:
frontend/index.html

---

## API Endpoints

| Method | Endpoint       | Description     |
| ------ | -------------- | --------------- |
| GET    | /api/tasks     | Get all tasks   |
| POST   | /api/tasks     | Create new task |
| DELETE | /api/tasks/:id | Delete task     |

---

## How It Works

1. User adds a task from UI
2. Frontend sends request using Fetch API
3. Backend (Express) processes request
4. MongoDB stores the task
5. Tasks are fetched and displayed on UI
6. Progress bar updates dynamically

---

## Notification Feature

* Requests browser permission
* Sends alert/notification if task is due **tomorrow**

---

## Limitations

* Task completion is not saved in database
* Description, priority, and date may not persist unless backend is extended
* No authentication system

---

## Future Enhancements

* Edit/Update tasks
* Store completion status in DB
* User login/signup system
* Responsive design
* Deployment (Render / Vercel / MongoDB Atlas)

---

## Author

Your Name
GitHub: https://github.com/vishnupriyagomahan

---

## License

This project is licensed under the MIT License.
