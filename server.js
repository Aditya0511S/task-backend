const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

admin.initializeApp({
  credential: admin.credential.cert(require("./serviceAccountKey.json"))
});

const db = admin.firestore();

// Add Task
app.post("/addTask", async (req, res) => {
  const { userId, title, deadline } = req.body;

  const taskRef = db.collection("users")
    .doc(userId)
    .collection("tasks")
    .doc();

  await taskRef.set({
    title,
    deadline,
    status: "pending"
  });

  res.send("Task Added");
});

// Get Tasks
app.get("/tasks/:userId", async (req, res) => {
  const snapshot = await db
    .collection("users")
    .doc(req.params.userId)
    .collection("tasks")
    .get();

  const tasks = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  res.json(tasks);
});

app.listen(3000, () => console.log("Server running"));