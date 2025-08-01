// app.js
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { submitToHubSpot } = require('./server/submit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve la pagina HTML
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint per ricevere il form
app.post('/submit', async (req, res) => {
  try {
    const hubspotResponse = await submitToHubSpot(req.body);
    res.status(200).json({ success: true, hubspotResponse });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Avvia server
app.listen(PORT, () => {
  console.log(`Server avviato su http://localhost:${PORT}`);
});