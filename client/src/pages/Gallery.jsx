// src/pages/Gallery.jsx
import './Gallery.css';
import gestures from '../assets/gestures.json'; // Array of image URLs

export default function Gallery() {
  return (
    <div className="gallery">
      <h2>Gesture Gallery</h2>
      <div className="grid">
        {gestures.map((img, i) => (
          <img key={i} src={img} alt={`Gesture ${i}`} />
        ))}
      </div>
    </div>
  );
}
