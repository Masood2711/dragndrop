import React, { useState } from "react";
import "./App.css";

function App() {
  // Store digits from 0 to 9
  const [digits, setDigits] = useState([
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9
  ]);

  // Store the index of the dragged digit
  const [draggedIndex, setDraggedIndex] = useState(null);

  // Store the index of the box being hovered over
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Runs when dragging starts
  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  // Runs when dragging over another box
  const handleDragOver = (index, event) => {
    event.preventDefault();
    setDragOverIndex(index);
  };

  // Runs when the digit is dropped
  const handleDrop = (targetIndex, event) => {
    event.preventDefault();

    const sourceIndex = draggedIndex;

    if (sourceIndex === null || sourceIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    // Make a copy of the original array
    const updatedDigits = [...digits];

    // Remove the dragged digit
    const draggedDigit = updatedDigits.splice(sourceIndex, 1)[0];

    // Insert the dragged digit at the target position
    updatedDigits.splice(targetIndex, 0, draggedDigit);

    // Update the digits
    setDigits(updatedDigits);

    // Reset drag states
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  // Runs when dragging finishes
  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="app-container">
      <div className="drag-card">

        <header className="card-header">
          <h1>Drag &amp; Drop Digits</h1>
          <p>Drag the boxes to reorder the digits 0–9.</p>
        </header>

        <div className="digit-grid">
          {digits.map((digit, index) => (
            <div
              key={digit}
              className={`digit-box ${
                draggedIndex === index ? "dragging" : ""
              } ${
                dragOverIndex === index ? "drag-over" : ""
              }`}
              draggable={true}
              onDragStart={() => handleDragStart(index)}
              onDragOver={(event) => handleDragOver(index, event)}
              onDrop={(event) => handleDrop(index, event)}
              onDragEnd={handleDragEnd}
            >
              {digit}
            </div>
          ))}
        </div>

        <footer className="card-footer">
          Tip: Try reordering to make{" "}
          <code>0123456789</code> or reverse it!
        </footer>

      </div>
    </div>
  );
}

export default App;