import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function EditItem() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
  });

  useEffect(() => {
    API.get(`/items/${id}`).then((res) => {
      if (res.data.success) {
        setForm(res.data.data);
      }
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put(`/items/${id}`, form);
      if (res.data.success) navigate("/items");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Edit Item</h3>

      <div className="card p-4 mt-3">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Name</label>
            <input
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Category</label>
            <input
              name="category"
              className="form-control"
              value={form.category}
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
              value={form.quantity}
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
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary">Update Item</button>
        </form>
      </div>
    </div>
  );
}

export default EditItem;
