import { useDispatch } from "react-redux";
import { addToCart } from "@mf-app/shared";
import { Button } from "@mf-app/ui";

export default function ListPage() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>List Page</h2>

      <Button onClick={() => dispatch(addToCart())}>
        Add to Cart
      </Button>
    </div>
  );
}