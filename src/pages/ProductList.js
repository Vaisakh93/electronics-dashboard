import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useSelector } from "react-redux";

function ProductList() {
  const [products, setProducts] = useState([]);
  const token = useSelector(state => state.auth.token);

  useEffect(() => {
    api.get("/product", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => setProducts(res.data))
    .catch(() => alert("Error fetching products"));
  }, [token]);

  return (
    <div className="container mt-5">
      <h3>Product List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.description}</td>
              <td>₹{p.price}</td>
              <td>{p.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
