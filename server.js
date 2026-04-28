const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'complaints.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Read / Write ───
function readComplaints() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeComplaints(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ─── API ───
app.get('/api/stats', (req, res) => {
  const complaints = readComplaints();
  res.json({ total: complaints.length, byStatus: {} });
});

// ─── PAGE ROUTES (ADD HERE) ───
app.get('/', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
);

app.get('/submit', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'submit.html'))
);

app.get('/track', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'track.html'))
);

app.get('/admin', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'admin.html'))
);

app.get('/docs', (req, res) =>
  res.sendFile(path.join(__dirname, 'public', 'docs.html'))
);

// ─── START SERVER ───
app.listen(PORT, () => {
  console.log(`Running at http://localhost:${PORT}`);
});