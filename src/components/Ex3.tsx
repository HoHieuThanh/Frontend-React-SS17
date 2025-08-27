import { useState } from "react";

export default function ChangeColor() {
  const [color, setColor] = useState("black");
  const handleChangeColor = () => {
    setColor(prev => (prev === "black" ? "red" : "black"));
  };

  return (
    <div>
      <p style={{ color: color }}>Văn bản</p>
      <button onClick={handleChangeColor}>Thay đổi màu chữ</button>
    </div>
  );
}
