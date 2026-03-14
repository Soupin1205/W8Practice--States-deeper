import React, { useState } from "react";

export default function App() {

  // State for the score
  const [score, setScore] = useState(0);

  const getScoreBarStyle = () => {
    // 1- Compute width
    const scoreWidth = `${score * 10}%`;

    // 2- Compute color
    let scoreColor = "#f3bc47"; // red

    if (score >= 9) {
      scoreColor = "#06a94a"; // green
    } else if (score >= 7) {
      scoreColor = "#3fc878"; // orange
    } else if (score >= 4) {
      scoreColor = "#a7e87b"; // yellow
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input
          type="number"
          min="0"
          max="10"
          value={score}
          onChange={(e) => setScore(e.target.value)}
        />

        <div className="score-bar">
          <div
            className="score-bar-value"
            style={getScoreBarStyle()}
          ></div>
        </div>
      </div>
    </>
  );
}