
import { useDispatch } from "react-redux";
import { addToCart } from "../REDUX/cartSlice";

const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 85000
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "Clothing",
    price: 1500
  },
  {
    id: 3,
    name: "Headphones",
    category: "Electronics",
    price: 3500
  },
  {
    id: 4,
    name: "Watch",
    category: "Accessories",
    price: 5000
  },
  {
    id: 5,
    name: "Jeans",
    category: "Clothing",
    price: 2800
  }
];

function ProductTable() {
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2>Product Catalog</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>Rs. {product.price}</td>
              <td>
                <button
                  onClick={() => dispatch(addToCart(product))}
                >
                  Add to Cart
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
