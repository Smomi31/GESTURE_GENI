import express from 'express';
const router = express.Router();

const users = []; // Temporary in-memory store

router.post('/signup', (req, res) => {
  const { email, password } = req.body;
  if (!email.includes('@')) {
    return res.json({ success: false, message: 'Email must include "@"' });
  }
  users.push({ email, password });
  res.json({ success: true });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ success: true });
  } else {
    res.json({ success: false, message: 'Invalid credentials' });
  }
});

export default router;
