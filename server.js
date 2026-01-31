const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/message', (req, res) => {
  res.json({ message: "Hello from VM1 Backend Microservice!" });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
