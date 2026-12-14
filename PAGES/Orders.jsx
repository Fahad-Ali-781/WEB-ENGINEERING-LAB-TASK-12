
import { Link } from "react-router-dom";

function Orders() {
  return (
    <div className="container">
      <h2>Orders</h2>

      <p>Your mock order was processed successfully.</p>

      <Link to="/">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}

export default Orders;
