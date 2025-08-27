import { useState } from "react";

export default function Ex1() {
  const [name] = useState("Nguyễn Văn A");

  return (
    <div>Họ và tên: {name}</div>
  )
}
