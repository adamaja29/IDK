const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  console.log('A');
  res.send('B');
  console.log('C');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});