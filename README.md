# NeoCheck 🚀

NeoCheck is a backend-based check-in and attendance management system built with **Node.js, Express, and MongoDB**. It allows users to perform quick check-ins and store attendance records efficiently through REST APIs.

This project demonstrates backend development skills including API design, database integration, and project structuring.

---

## ✨ Features

* User check-in using name and email
* Stores check-in records in MongoDB
* Retrieve all check-ins (latest first)
* RESTful API architecture
* Clean and scalable backend structure
* Environment variable configuration

---

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Tools:** dotenv, CORS, Git

---

## 📂 Project Structure

```
neocheck/
│
├── models/          # Mongoose schemas
├── routes/          # API routes
├── server.js        # Entry point
├── .env             # Environment variables
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Kushagra901/neocheck.git
cd neocheck
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the root folder:

```
MONGO_URI=mongodb://127.0.0.1:27017/neocheck
PORT=5000
```

---

### 4. Run the server

```bash
node server.js
```

Server will start at:

```
http://localhost:5000
```

---

## 📡 API Endpoints

### Create Check-in

**POST** `/api/checkins`

Request Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

### Get All Check-ins

**GET** `/api/checkins`

Returns all check-in records sorted by latest time.

---

## 📚 What I Learned

* Building REST APIs with Express
* MongoDB integration using Mongoose
* Environment configuration with dotenv
* Structuring backend projects professionally
* Handling asynchronous operations and error management

---

## 🔮 Future Improvements

* JWT-based user authentication
* Admin dashboard
* Frontend interface (React)
* Email notifications after check-in
* Deployment on Render / Railway

---

## 👨‍💻 Author

**Kushagra Srivastava**
GitHub: https://github.com/Kushagra901

---

⭐ If you find this project useful, feel free to star the repository!
