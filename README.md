# Task Manager App

Welcome to your simple and fun task management app built with NestJS! This project is a lightweight backend application where you can create, manage, and organize tasks with a clean REST API.

## What this project is about

This app demonstrates how to build a small but practical CRUD-style application using the NestJS framework. It is perfect for learning the basics of:

- creating modules, controllers, and services
- handling requests with DTOs
- building a simple REST API
- structuring a backend project in a clean way

## Features

- Create a new task
- View all tasks
- View one task by ID
- Update an existing task
- Delete a task

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run start:dev
```

The server will start on:

```text
http://localhost:3000
```

### 3. Test the API

You can use tools like Postman, Insomnia, or curl to send requests.

## Available endpoints

### Create a task

```http
POST /tasks
```

Example body:

```json
{
  "title": "Buy groceries",
  "description": "Get milk, bread, and eggs"
}
```

### Get all tasks

```http
GET /tasks
```

### Get one task

```http
GET /tasks/:id
```

### Update a task

```http
PUT /tasks/:id
```

### Delete a task

```http
DELETE /tasks/:id
```

## Running tests

```bash
npm run test
```

## Project structure

A simple structure for this project includes:

- `src/app.module.ts` – main application module
- `src/tasks/` – task-related controller, service, and DTO files
- `test/` – end-to-end test files

## Notes

This is a beginner-friendly NestJS project designed to help you understand how a backend app can grow from a simple idea into a more organized API.

Happy coding! 🎉
