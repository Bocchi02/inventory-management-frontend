import { useEffect, useState } from "react";
import API from "../api/axios";

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get("/items").then((res) => {
      if (res.data.success) setItems(res.data.data);
    });
  }, []);

  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div className="container">
      <h3 className="mb-4">Dashboard</h3>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Total Items</h5>
            <h2>{totalItems}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Total Stock Quantity</h5>
            <h2>{totalQuantity}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Total Inventory Value</h5>
            <h2>₱{totalValue.toLocaleString()}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
