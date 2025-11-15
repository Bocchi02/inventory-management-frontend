import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function AddItem() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/items", form);
      if (res.data.success) navigate("/items");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Add Item</h3>

      <div className="card p-4 mt-3">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input
              name="name"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Category</label>
            <input
              name="category"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Quantity</label>
            <input
              name="quantity"
              type="number"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Price</label>
            <input
              name="price"
              type="number"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary">Save Item</button>
        </form>
      </div>
    </div>
  );
}

export default AddItem;
