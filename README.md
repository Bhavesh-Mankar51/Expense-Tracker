# Expense Tracker - MERN stack Based Fullstack Application

A MERN stack based web application that tracks user expenses.

## Features

- **CRUD Functionality**: User can Create, Read, Update, Delete expenses & income 
- **Real-time Transaction Tracking**: See expenses & income instantly at one place 
- **Production Ready**: Error handling, loading states, empty states, refresh logic
- **Fast Refresh**: One-click data reload with optimistic UI updates


## How to Run the Project (Setup Instructions)

Follow the steps below to get the project running locally 

### 1. Clone the repository
```bash
git clone https://github.com/Bhavesh-Mankar51/Expense-Tracker.git
cd Expense-Tracker
```
### 2. Setup Backend

From the root directory, navigate to the backend folder:
```bash
cd server
npm install
```

Before running the backend, create .env file inside server directory with following variables:

```bash
MONGODB_URI = "YOUR_MONGODB_DATABASE_URI"
PORT = "PORT_NUMBER_FOR_BACKEND_SERVER"
```


Then start the backend server:
```bash
npm run dev
```

### 3. Setup Frontend

From the root directory, navigate to the frontend folder:
```bash
cd client
```

Install dependencies:
```bash
npm install
```

Start the frontend server:
```bash
npm run dev
```

Now your app should be running successfully 🎉



