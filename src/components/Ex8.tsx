import { useState } from "react";

export default function Hobbies() {
  const hobbiesList = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];
  const [selectedHobbies, setSelectedHobbies] = useState<string[]>([]);

  const handleChange = (hobby: string) => {
    setSelectedHobbies((prev) =>
      prev.includes(hobby)
        ? prev.filter((item) => item !== hobby)
        : [...prev, hobby]
    );
  };

  return (
    <div>
        <p>Sở thích: {selectedHobbies.join(", ")}</p>

      {hobbiesList.map((hobby) => (
        <div key={hobby}>
          <input
            type="checkbox"
            checked={selectedHobbies.includes(hobby)}
            onChange={() => handleChange(hobby)}
          />
          {hobby}
        </div>
      ))}
    </div>
  );
}
