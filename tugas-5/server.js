// server.js
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

// URL API JSONPlaceholder
const API_URL = 'https://jsonplaceholder.typicode.com/users';

/* === CREATE USER (POST) === */
app.post('/users', async (req, res) => {
  try {
    const response = await axios.post(API_URL, req.body);
    res.status(201).json({
      message: 'User created successfully',
      data: response.data
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error: error.message });
  }
});

/* === DELETE USER (DELETE) === */
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    res.status(200).json({
      message: `User with ID ${id} deleted successfully`,
      data: response.data
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
