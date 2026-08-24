# ChatBox – RESTful APIs

A backend web application built using **Node.js, Express.js, MongoDB, and EJS**.
This project demonstrates how to build and manage a chat application using RESTful API principles.

## 🚀 Features

* Create new chats
* View all chats
* View individual chat details
* Edit existing chats
* Delete chats
* RESTful routing
* MongoDB database integration
* Mongoose for database operations
* EJS templating
* Express.js server
* Static files using CSS
* MVC-style project structure

## 🛠️ Technologies Used

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **EJS**
* **HTML/CSS**
* **JavaScript**

## 📁 Project Structure

```text
ChatBox-with-Restful-APIS/
│
├── models/
│   └── chat.js
│
├── public/
│   └── CSS files
│
├── views/
│   ├── chats/
│   └── new.ejs
│
├── index.js
├── init.js
├── package.json
├── package-lock.json
└── .gitignore
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/07Dhrubansal/ChatBox-with-Restful-APIS.git
```

### 2. Navigate to the project

```bash
cd ChatBox-with-Restful-APIS
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your system.

### 5. Run the application

```bash
node index.js
```

The application will run on:

```text
http://localhost:8080
```

## 🔄 RESTful Operations

| Method | Operation         | Description        |
| ------ | ----------------- | ------------------ |
| GET    | `/chats`          | Display all chats  |
| GET    | `/chats/new`      | Show new chat form |
| POST   | `/chats`          | Create a new chat  |
| GET    | `/chats/:id/edit` | Show edit form     |
| PUT    | `/chats/:id`      | Update a chat      |
| DELETE | `/chats/:id`      | Delete a chat      |

## 🗄️ Database

This project uses **MongoDB** as the database and **Mongoose** as the ODM.

Each chat contains information such as:

* Sender
* Receiver
* Message
* Created/Updated time

## 🎯 Learning Objectives

This project helped me understand:

* Building RESTful APIs with Express.js
* CRUD operations
* MongoDB and Mongoose
* Express routing
* EJS templates
* Middleware
* MVC project structure
* HTTP methods
* Connecting a backend application with a database

## 👨‍💻 Author

**Dhrubansal**

GitHub: [07Dhrubansal](https://github.com/07Dhrubansal)

## 📌 Future Improvements

* User authentication and authorization
* Real-time messaging using Socket.IO
* User profiles
* Message timestamps
* Image/file sharing
* Deployment to a cloud platform

---

⭐ If you found this project useful, consider giving it a star!
