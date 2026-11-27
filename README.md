# Blog CRUD Console Application

## About the Project

A simple console-based blog management application built with JavaScript, Node.js, MySQL, and Sequelize ORM. This project was developed to practice CRUD operations, authentication, and role-based access.

## Features

- **Reader:** View all blogs without logging in.
- **User:** Register, login, create, view, search, update, and delete personal blogs.
- **Admin:** View all users and blogs, search blogs, activate or deactivate users, and delete users or blogs.
- Password hashing using bcrypt.

## Technologies Used

JavaScript, Node.js, MySQL, Sequelize, bcrypt, dotenv, and prompt-sync.

## Database

Database name: `blogdb`

- `users` — Stores user information.
- `blogs` — Stores blog information.

Both tables have a one-to-many relationship through `userId`.

## Project Structure

- `db.js` — Database connection and models.
- `userController.js` — User management.
- `blogController.js` — Blog CRUD operations.
- `main.js` — Final console application.

I used `test.js` locally to practice individual functions before integrating them into `main.js`.

## Setup and Usage

1. Clone or download the repository.
2. Install dependencies using `npm install`.
3. Create a MySQL database named `blogdb`.
4. Create a `.env` file with the following configuration:

```
DB_NAME=blogdb
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306
```

5. Start the application using `node main.js`.
6. Register and log in to access the User Menu. To access the Admin Menu, manually change a registered user's role to `admin` in the database.

## Video Demonstration

[Watch Project Demonstration](https://drive.google.com/file/d/1EAZTiRDbXnrWYooxYoqd9N_pxu0sqL_v/view?usp=sharing)

## Assignment

- **Batch:** 20
- **Topic:** CRUD Console Project
