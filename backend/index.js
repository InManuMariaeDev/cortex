const express = require('express');
const cors = require('cors');
const router=require('./routes')
const path = require('path');
const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

// ✅ serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(router)

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
