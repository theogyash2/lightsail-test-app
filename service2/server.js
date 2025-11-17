const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from SERVICE 2!');
});

app.get('/health', (req, res) => {
  res.send('OK SERVICE 2');
});

app.listen(4000, () => {
  console.log("Service 2 running on port 4000");
});
