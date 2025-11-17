const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from SERVICE 1!');
});

app.get('/health', (req, res) => {
  res.send('OK SERVICE 1');
});

app.listen(3000, () => {
  console.log("Service 1 running on port 3000");
});
