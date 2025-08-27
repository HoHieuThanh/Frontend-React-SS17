import { useState } from "react";

export default function Toggle() {
  const [isVisible, setIsVisible] = useState(true);
  const toggleTitle = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <div>
      <button onClick={toggleTitle}>
        {isVisible ? "Ẩn" : "Hiện"}
      </button>

      {isVisible && <h2>Tiêu đề</h2>}
    </div>
  );
}
