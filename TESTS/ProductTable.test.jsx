import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import ProductTable from "../COMPONENTS/ProductTable";
import cartReducer from "../REDUX/cartSlice";

function renderProductTable() {
  const store = configureStore({
    reducer: {
      cart: cartReducer
    }
  });

  render(
    <Provider store={store}>
      <ProductTable />
    </Provider>
  );

  return store;
}

describe("ProductTable Component", () => {
  test("displays sample product names and prices", () => {
    renderProductTable();

    expect(screen.getByText("Laptop")).toBeInTheDocument();
    expect(screen.getByText("T-Shirt")).toBeInTheDocument();
    expect(screen.getByText("Headphones")).toBeInTheDocument();
    expect(screen.getByText("Watch")).toBeInTheDocument();
    expect(screen.getByText("Jeans")).toBeInTheDocument();

    expect(screen.getByText("Rs. 85000")).toBeInTheDocument();
    expect(screen.getByText("Rs. 1500")).toBeInTheDocument();
    expect(screen.getByText("Rs. 3500")).toBeInTheDocument();
    expect(screen.getByText("Rs. 5000")).toBeInTheDocument();
    expect(screen.getByText("Rs. 2800")).toBeInTheDocument();
  });

  test("adds a product to cart when Add to Cart is clicked", async () => {
    const user = userEvent.setup();
    const store = renderProductTable();

    const addButtons = screen.getAllByRole("button", {
      name: "Add to Cart"
    });

    await user.click(addButtons[0]);

    const cartItems = store.getState().cart.items;

    expect(cartItems).toHaveLength(1);
    expect(cartItems[0].name).toBe("Laptop");
    expect(cartItems[0].quantity).toBe(1);
  });
});