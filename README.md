# Blood Donation Management System 🩸

A web-based Blood Donation Management System designed to manage blood donation records, track available blood quantities, and handle blood requests efficiently.

The application provides a simple interface to record donations, submit blood requirements, and allocate available blood based on matching blood groups and requested quantities.

## 🚀 Features

- **Add Blood Donations:** Record donated blood details, including blood type and quantity.
- **Manage Blood Requests:** Create and maintain blood requests with the required blood type and quantity.
- **Track Blood Availability:** Retrieve donation records and monitor available quantities.
- **Blood Allocation:** Match requests with available donations based on blood type and quantity.
- **Automatic Quantity Updates:** Update remaining donation quantities after successful allocation.
- **Request Status Tracking:** Identify whether a blood request has been allocated.
- **Database Integration:** Store donation and request information using MongoDB.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | User interface styling |
| JavaScript | Frontend interactions |
| Node.js | Backend runtime |
| Express.js | Server and API development |
| MongoDB | Database management |

## ⚙️ How It Works

1. Donations are added with blood type and quantity.
2. Blood requests are submitted with the required blood type and quantity.
3. The application checks available donations for a matching blood type.
4. It verifies whether the available quantity is sufficient.
5. Upon successful allocation, the available donation quantities are updated.
6. The request is marked as allocated.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/donations` | Add a blood donation |
| GET | `/api/donations` | Retrieve donation records |
| POST | `/api/requests` | Create a blood request |
| GET | `/api/requests` | Retrieve blood requests |
| DELETE | `/api/requests/:id` | Delete a blood request |

## 📂 Project Structure

```text
blood-donation-management/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

*The public folder's exact contents may differ from this example.*

## ▶️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/gokulalakshmi-a/blood-donation-management.git
```

### 2. Navigate to the project directory

```bash
cd blood-donation-management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is running locally. The application uses the database `blood_tracker`.

### 5. Run the application

```bash
node app.js
```

### 6. Open in browser

Visit:

```text
http://localhost:3000
```

## 🎯 Learning Outcomes

- Understanding Node.js and Express.js backend development.
- Creating REST API endpoints.
- Connecting a web application with MongoDB.
- Performing CRUD operations.
- Implementing blood availability and allocation logic.
- Integrating frontend and backend functionality.

## 👩‍💻 Developer

**Gokula Lakshmi A**

- GitHub: [gokulalakshmi-a](https://github.com/gokulalakshmi-a)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/gokulalakshmi-a-04o2006/)

---

⭐ If you find this project useful, consider giving the repository a star!
