# 🚀 AI Flow Project

A simple full-stack AI application where users can enter a prompt and get an AI-generated response using a visual flow interface.

---

## 🧩 Tech Stack

- **Frontend:** React + React Flow
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **AI API:** OpenRouter (Free Model)

---

## ✨ Features

- 📝 Enter prompt in input node
- 🤖 Get AI response in result node
- 🔗 Visual flow using React Flow
- 💾 Save prompt & response to database

---

## 📁 Project Structure

```
ai-flow-project/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── App.js
│   └── components/
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/ai-flow-project.git
cd ai-flow-project
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_uri
OPENROUTER_API_KEY=your_api_key
```

Run server:

```
node server.js
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🔄 How It Works

1. User enters prompt
2. Clicks **Run Flow**
3. Request goes to backend
4. Backend calls AI API
5. Response displayed in result node
6. Save button stores data in MongoDB

---

## 📌 Future Improvements

- Add loading animation
- Show history of prompts
- Deploy project (Render / Netlify)

---

## Author

Shembule Chakuli
