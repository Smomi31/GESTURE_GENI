import express from 'express';
const router = express.Router();

router.post('/', (req, res) => {
  const { text } = req.body;
  const gestures = text.split('').map(char => `/images/${char}.png`);
  res.json({ gestures });
});

export default router;
