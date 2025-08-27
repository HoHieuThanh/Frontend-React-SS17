import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Ex2() {
  const [product] = useState<Product>({
    id: 1,
    name: "Coca cola",
    price: 10,
    quantity: 5
  });

  return (
    <div>
      <h2>Thông tin sản phẩm</h2>
      <p>ID: {product.id}</p>
      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}
