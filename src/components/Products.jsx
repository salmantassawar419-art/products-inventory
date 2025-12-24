import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Product.css";

const initialForm = { ProductName: "", Quantity: "", Price: "", Description: "", Image: "", Discount: "" };
const API_URL = "http://localhost:3000/api/product";

export default function ProductsApp() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [form, setForm] = useState(initialForm);

  const showToast = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const getProducts = async () => {
    try {
      const { data } = await axios.get(API_URL);
      setProducts(Array.isArray(data) ? data : []);
    } catch { showToast("Connection Failed!", "error"); }
  };

  useEffect(() => { getProducts(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.ProductName || !form.Price) return showToast("Fields missing!", "error");
    try {
      const res = editId ? await axios.put(`${API_URL}/${editId}`, form) : await axios.post(API_URL, form);
      showToast(editId ? "Updated!" : "Added!");
      setForm(initialForm);
      setEditId(null);
      getProducts();
    } catch { showToast("Error saving product", "error"); }
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Confirm Delete?") && (await axios.delete(`${API_URL}/${id}`)).status === 200) {
      showToast("Removed!", "error");
      getProducts();
    }
  };

  const filteredProducts = products.filter(p => p.ProductName.toLowerCase().includes(searchTerm.toLowerCase()));
  const productChunks = Array.from({ length: Math.ceil(filteredProducts.length / 8) }, (_, i) => filteredProducts.slice(i * 8, i * 8 + 8));

  return (
    <div className="app-container">
      {message.text && <div className="toast" style={{ background: message.type === "error" ? "#e53e3e" : "#1a1a1a" }}>{message.text}</div>}

      <section className="search-section">
        <input className="search-field" placeholder="Search product..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </section>

      <section className="slider-section">
        {productChunks.map((chunk, idx) => (
          <div key={idx} style={{ marginBottom: "40px" }}>
            <h3 className="section-title">Batch {idx + 1}</h3>
            <div className="slider-wrapper">
              {chunk.map(p => (
                <div key={p._id} className="slide-card">
                  <div className="slide-img-container">
                    <img src={p.Image || "https://via.placeholder.com/400"} className="slide-img" alt="" />
                    {p.Discount > 0 && <div className="discount-badge">-{p.Discount}%</div>}
                  </div>
                  <div className="slide-info">
                    <h4 className="p-name">{p.ProductName}</h4>
                    <div className="price-container">
                      {p.Discount > 0 ? (
                        <><span className="old-price">Rs.{p.Price}</span> <span className="new-price">Rs.{(p.Price - (p.Price * p.Discount) / 100).toFixed(0)}</span></>
                      ) : <span className="new-price">Rs.{p.Price}</span>}
                    </div>
                    <div className="stock-tag">STOCK: {p.Quantity || 0}</div>
                    <p style={{fontSize: '10px', color: '#a0aec0', marginTop: '5px', height: '20px', overflow: 'hidden'}}>{p.Description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="inventory-section">
        <div className="inventory-grid">
          <div className="form-container">
            <h4>{editId ? "Edit" : "Add"} Item</h4>
            <input className="inv-input" name="ProductName" placeholder="Name" value={form.ProductName} onChange={handleChange} />
            <div style={{ display: "flex", gap: "5px" }}>
              <input className="inv-input" name="Quantity" placeholder="Qty" value={form.Quantity} onChange={handleChange} />
              <input className="inv-input" name="Price" placeholder="Price" value={form.Price} onChange={handleChange} />
            </div>
            <div style={{ display: "flex", gap: "5px" }}>
              <input className="inv-input" name="Discount" placeholder="Disc %" value={form.Discount} onChange={handleChange} />
              <input className="inv-input" name="Image" placeholder="Image URL" value={form.Image} onChange={handleChange} style={{ flex: 2 }} />
            </div>
            <textarea className="inv-input" name="Description" placeholder="Description..." value={form.Description} onChange={handleChange} style={{ height: "40px" }} />
            <button className="submit-btn" onClick={handleSubmit}>{editId ? "UPDATE" : "SAVE"}</button>
            {editId && <button onClick={() => { setEditId(null); setForm(initialForm); }} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', marginTop: '5px' }}>Cancel</button>}
          </div>

          <div className="table-wrapper">
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <td className="phead" >Items</td>
              <td className="phead" >Quantity</td>
              <tbody style={{ fontSize: '13px' }}>
                {products.map(p => (
                  <tr key={p._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '10px' }}>{p.ProductName}</td>
                    <td style={{ padding: '10px' }}>{p.Quantity}</td>
                    <td style={{ padding: '10px' }}>
                      <button className = "edbtn" onClick={() => { setEditId(p._id); setForm(p); window.scrollTo(0, document.body.scrollHeight); }} >EDIT</button>
                      <button className = "delbtn" onClick={() => deleteProduct(p._id)}>DELETE</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}