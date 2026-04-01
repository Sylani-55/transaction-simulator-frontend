# 💳 Transaction Simulator (Frontend Only)

A browser-based application that simulates a **payment transaction system** using pure **HTML, CSS, and JavaScript**, mimicking real-world backend transaction processing logic.

---

## 🚀 Features

* 🔐 Secure PIN validation using SHA-256 hashing (Web Crypto API)
* 💳 In-memory card management
* 💰 Transaction processing (Withdraw / Top-up)
* 📜 Transaction history logging
* ⚡ Fast frontend execution (no backend required)
* 🎨 Modern responsive UI

---

## 🏗️ Architecture

```
User Interface (HTML + CSS)
        │
        ▼
JavaScript (Event Handling)
        │
        ▼
Business Logic (Validation + Processing)
        │
        ▼
In-Memory Storage (Objects & Arrays)
```

---

## 📂 Project Structure

```
transaction-simulator-frontend/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ Setup & Run

### ✅ Option 1: Direct Browser

1. Clone the repository:

```
git clone https://github.com/Sylani-55/transaction-simulator-frontend.git
```

2. Open `index.html` in your browser

---

### ✅ Option 2: Live Server (Recommended)

1. Open project in VS Code
2. Install **Live Server extension**
3. Right-click `index.html`
4. Click **Open with Live Server**

---

## 💳 Default Test Card

```
Card Number: 4123456789012345
PIN: 1234
Balance: 1000
Status: ACTIVE
```

---

## 🔄 Application Features

### 1️⃣ Make Transaction

* Enter:

  * Card Number
  * PIN
  * Type (Withdraw / Topup)
  * Amount

---

### 2️⃣ Check Balance

* Enter card number → Click **Check**

---

### 3️⃣ Transaction History

* Enter card number → Click **View**

---

## 🔐 Security

* PIN hashed using SHA-256 (Web Crypto API)
* No plaintext PIN stored
* No PIN logging

---

## 📊 Sample Output

### ✅ Success

```
Transaction Successful
Balance: ₹800
```

### ❌ Invalid PIN

```
Invalid PIN
```

### ❌ Insufficient Balance

```
Insufficient balance
```

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Web Crypto API

---

## 🎯 Key Concepts Demonstrated

* Frontend state management (in-memory storage)
* Secure hashing (SHA-256)
* DOM manipulation
* Form validation
* Simulating backend logic in frontend

---

## 🚀 Future Improvements

* 💾 LocalStorage (data persistence)
* 💳 Add new card feature
* 🚫 Block/Unblock card
* 🔔 Toast notifications
* 🌙 Dark mode
* 🌐 Convert to full-stack (Go backend)

---

## 👨‍💻 Author

**Syed Mohammed Sylani**
