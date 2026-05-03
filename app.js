const express = require('express');
const app = express();

// Port 3001 used to avoid conflict with peer project on the same Mac
const port = 3001;

app.get('/', (req, res) => {
  res.send(`
    <div style="text-align: center; margin-top: 50px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
      <h1 style="color: #1a73e8;">Hello DevOps - Final Project</h1>
      <p style="font-size: 1.3em;">Deployed by: <strong>Airiel</strong></p>
      <p>Student ID: <strong>BSW01085317</strong></p>
      <hr style="width: 40%; border: 0.5px solid #ddd;">
      <p style="color: #5f6368;">Build Automation & Kubernetes Deployment Verified</p>
    </div>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    developer: 'Airiel',
    studentID: 'BSW01085317'
  });
});

app.listen(port, () => {
  console.log(`Airiel's app is active! Access at http://localhost:${port}`);
});
