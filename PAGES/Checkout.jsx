
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../REDUX/cartSlice";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(
    state => state.cart.items
  );

  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (cartItems.length === 0) {
      return;
    }

    dispatch(clearCart());
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="container">
        <h2>Order Confirmed!</h2>
        <p>Your mock order has been placed successfully.</p>

        <button onClick={() => navigate("/orders")}>
          View Orders
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Mock Checkout</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <h3>Order Summary</h3>

          {cartItems.map(item => (
            <p key={item.id}>
              {item.name} × {item.quantity} = Rs.{" "}
              {item.price * item.quantity}
            </p>
          ))}

          <h3>Total: Rs. {totalPrice}</h3>

          <button onClick={placeOrder}>
            Place Order (Mock Payment)
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
