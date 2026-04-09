# 📍 School Management API

A simple Node.js + Express + MySQL backend API to manage schools and retrieve them based on distance from a user location.

---

## 🚀 Features

- Add a new school with details
- Fetch all schools sorted by proximity
- Distance calculation using coordinates
- RESTful API structure
- MySQL database integration

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MySQL
- CORS
- dotenv

---

## 📁 Project Structure
backend/
│── config/
│ └── db.js
│
│── controllers/
│ └── schoolController.js
│
│── routes/
│ └── schoolRoutes.js
│
│── utils/
│ └── distance.js
│
│── server.js
│── package.json


---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/bruntha24/Educase_Backend.git
cd Educase_Backend
2. Install dependencies
npm install
3. Configure environment variables

Create a .env file in the root directory:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=school_db
4. Create MySQL Database
CREATE DATABASE school_db;

USE school_db;

CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  address VARCHAR(255),
  latitude FLOAT,
  longitude FLOAT,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(20),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
5. Start the server
npm run dev

Server will run at:

http://localhost:5000
📌 API Endpoints
➕ Add School

POST /addSchool

Request Body:

{
  "name": "ABC School",
  "address": "Chennai",
  "latitude": 13.0827,
  "longitude": 80.2707,
  "city": "Chennai",
  "state": "Tamil Nadu",
  "pincode": "600001",
  "description": "Good school"
}

Response:

{
  "message": "School added successfully",
  "id": 1
}
📍 List Schools (Sorted by Distance)

GET /listSchools?latitude=13.05&longitude=80.25

Response:

[
  {
    "id": 1,
    "name": "ABC School",
    "address": "Chennai",
    "latitude": 13.0827,
    "longitude": 80.2707,
    "distance": 5.2
  }
]
📦 Dependencies
{
  "cors": "^2.x",
  "dotenv": "^16.x",
  "express": "^4.x",
  "mysql2": "^3.x"
}
🧠 How Distance Works

The API calculates distance between two locations using latitude and longitude (Haversine formula).

📌 Future Improvements
Add authentication (JWT)
Add pagination for school listing
Improve error handling
Add validation using middleware
Deploy API on cloud (Render / Railway)
👨‍💻 Author
Your Name
GitHub: https://github.com/bruntha24
