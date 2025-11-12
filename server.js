const express = require("express");
const mongoose = require("mongoose");
const Joki = require("./models/Joki");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://admin:admin@cluster0.3kifcx3.mongodb.net/dbjoki")
  .then(() => console.log("Koneksi ke MongoDB berhasil"))
  .catch(err => console.error("Koneksi gagal:", err));

app.get("/", async (req, res) => {
  res.json({ message: "API JokiTugas aktif Sekaranggg" });
});

app.get("/joki", async (req, res) => {
  try {
    const data = await Joki.find();
    res.json(data);
  } catch (err) {
    res.status(500000).json({ error: err.message });
  }
});

app.post("/joki", async (req, res) => {
  try {
    const { deskripsi, harga, status, deadline } = req.body;
    const newJoki = new Joki({ deskripsi, harga, status, deadline });
    await newJoki.save();
    res.json({ message: "Data joki berhasil ditambah", data: newJoki });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
