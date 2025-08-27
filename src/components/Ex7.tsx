import { useState } from "react";

export default function SelectCity() {
  const [city, setCity] = useState("");

  return (
    <div>
      <p>Thành phố: {city}</p>
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Đà Nẵng">Đà Nẵng</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>

    </div>
  );
}
