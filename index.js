const express = require('express');
const app = express();
const port = 3000;

const userData = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com' }
]

app.get('/users', (req, res) => {
  res.json(userData);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});