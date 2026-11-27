# MDB — MongoDB Chat Application

This folder contains a MongoDB + Mongoose chat application learning project. It demonstrates full CRUD operations (Create, Read, Update, Delete) on chat messages using Express.js and EJS templating.

## 📂 File Structure

```
MDB/
├── index.js          # Main server: Express app + Mongoose connection + chat routes
├── init.js           # Database seeder — inserts sample chat messages
├── package.json      # Project config & dependencies
├── package-lock.json # Pinned dependency versions
├── models/
│   └── chat.js       # Mongoose schema & model for Chat
├── public/
│   └── css/
│       └── style.css # Styling for the chat UI
└── views/
    ├── index.ejs     # List all chats
    ├── edit.ejs      # Edit a chat message
    └── newchat.ejs   # Form to create a new chat
```

## 🎯 Concepts Learned

- MongoDB connection with Mongoose (`mongoose.connect`)
- Mongoose schemas & models
- CRUD operations (create, read, update, delete chats)
- EJS templating for chat UI
- Method override for PUT/DELETE via HTML forms
- Express error handling middleware
- Seeding sample data into the database

## 🛠️ Technologies

Node.js · Express.js · MongoDB · Mongoose · EJS

## 🚀 Local Setup

```bash
cd Backend/MDB
npm install
```

### Configure environment variables

Create a `.env` file from the example:

```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### Run

```bash
node index.js       # Start the server
node init.js        # Seed sample chat data (optional)
```

The app runs on port **8000**. Visit [`http://localhost:8000/chats`](http://localhost:8000/chats).

## 🔒 Security

- `MONGO_URL` is read from environment variables via `dotenv`
- Real `.env` file is excluded via `.gitignore` — never commit it
- `node_modules/` is excluded via `.gitignore`

---

<p align="center">
  <b>⭐ Star if you found this useful! ⭐</b>
</p>