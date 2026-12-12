# Queue Management

A school project that demonstrates a simple order queue system for shops, restaurants, and other pickup locations. Staff can create and manage orders in an administration interface, while a separate display interface shows the queue for a selected branch.

## Features

- Create branches (pickup locations) and orders.
- View orders by branch and update their status: **In progress**, **Ready for pickup**, or **Completed**.
- Delete orders and branches.
- Display a branch's orders on a separate screen. The display refreshes from the API every five seconds.
- Store all data in memory; no database or other persistent storage is used. Data is cleared when the backend restarts.

## Applications

- **Administration** (`frontend/admin`): select a branch, create branches and orders, change order statuses, and delete orders.
- **Queue display** (`frontend/client`): show the orders for a branch. Pass its ID in the URL, for example `http://localhost:5173/?branchId=123`.
- **Backend API** (`backend`): a REST API built with Express and TypeScript. Request bodies are validated with Joi.

## Tech stack

TypeScript, Node.js, Express, Joi, Vue 3, and Vite.

## Getting started

You need Node.js and npm. Install dependencies and start each part of the application in a separate terminal.

### 1. Start the backend

```bash
cd backend
npm install
npm run build
npm start
```

The API listens at `http://localhost:3000/api/v1`.

### 2. Start the administration interface

```bash
cd frontend/admin
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### 3. Start the queue display

```bash
cd frontend/client
npm install
npm run dev
```

Open the local URL printed by Vite and add a branch ID as the `branchId` query parameter, for example `http://localhost:5174/?branchId=123`. Create a branch in the administration interface first, then use the ID returned by the API.

## API overview

All endpoints are under `/api/v1`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/branch` | List branches |
| `GET` | `/branch/:id` | Get a branch |
| `POST` | `/branch` | Create a branch |
| `PATCH` | `/branch/:id` | Update a branch |
| `DELETE` | `/branch/:id` | Delete a branch |
| `GET` | `/branch/:id/order` | List orders for a branch |
| `GET` | `/order` | List all orders |
| `GET` | `/order/:id` | Get an order |
| `POST` | `/order` | Create an order |
| `PATCH` | `/order/:id` | Update an order |
| `DELETE` | `/order/:id` | Delete an order |

Example request bodies:

```json
{ "address": "Main Street" }
```

```json
{
  "number": 42,
  "description": "Takeaway order",
  "state": 0,
  "branchId": 123
}
```

Order states are numeric: `0` is **In progress**, `1` is **Ready for pickup**, and `2` is **Completed**.

## Project structure

```text
backend/           Express API and in-memory data models
frontend/admin/    Staff administration app
frontend/client/   Customer-facing queue display
zadani.txt         Original school assignment (Czech)
```
