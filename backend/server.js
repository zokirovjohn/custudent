import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MySQL ulanish
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "univeractive",
});

// Foydalanuvchi qo‘shish
app.post("/api/users", (req, res) => {
  const { userId, password, role, name } = req.body;

  if (!userId || !password || !role || !name) {
    return res.status(400).json({ message: "Barcha maydonlar to‘ldirilishi shart" });
  }

  db.query(
    "INSERT INTO users (userId, password, role, name) VALUES (?, ?, ?, ?)",
    [userId, password, role, name],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Bazaga qo‘shishda xatolik" });
      }
      res.json({ message: "Foydalanuvchi muvaffaqiyatli qo‘shildi" });
    }
  );
});

// Barcha foydalanuvchilarni olish
app.get("/api/users", (req, res) => {
  db.query("SELECT id, userId, role, name FROM users", (err, results) => {
    if (err) return res.status(500).json({ message: "Xatolik" });
    res.json(results);
  });
});

app.listen(5000, () => console.log("Server 5000-portda ishlayapti"));
