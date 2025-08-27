import { useState } from "react";

export default function CountText() {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea
        placeholder="Nhập nội dung..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
