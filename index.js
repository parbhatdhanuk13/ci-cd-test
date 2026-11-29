const express = require('express');
const app = express();
const port = 8282;


app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to the API!</h1>
    <h1>first change</h1>
    `);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});