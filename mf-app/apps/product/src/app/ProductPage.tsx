import { useSelector } from "react-redux";

export default function ProductPage() {
  const count = useSelector((state: any) => state.cart.count);

  return (
    <div>
      <h2>Product Page</h2>
      <p>Cart Count: {count}</p>
    </div>
  );
}

