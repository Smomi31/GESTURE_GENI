// src/pages/Convert.jsx
import { useState } from 'react';
import './Convert.css';

export default function Convert() {
  const [text, setText] = useState('');
  const [gestures, setGestures] = useState([]);

  const handleConvert = async () => {
    const res = await fetch('http://localhost:5000/api/convert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    setGestures(data.gestures);
  };

  return (
    <div className="convert">
      <h2>Convert Text to Gesture</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleConvert}>Convert</button>
      <div className="gesture-output">
        {gestures.map((g, i) => (
          <img key={i} src={g} alt={`Gesture ${i}`} />
        ))}
      </div>
    </div>
  );
}
