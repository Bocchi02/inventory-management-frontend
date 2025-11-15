import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Items() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await API.get("/items");
      if (res.data.success) setItems(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const deleteItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await API.delete(`/items/${id}`);
      fetchItems(); // Reload list
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Inventory Items</h3>
        <Link to="/items/add" className="btn btn-primary">
          Add Item
        </Link>
      </div>

      <div className="card mt-4">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>₱{item.price}</td>
                  <td>{new Date(item.dateAdded).toLocaleDateString()}</td>
                  <td>
                    <Link
                      to={`/items/edit/${item._id}`}
                      className="btn btn-sm btn-warning me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteItem(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-3">
                    No items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Items;
