import React, { useState } from "react";
import api from "../api/api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      const res = await api.post("/login", {
        email: email,
        password: password,
      });

      dispatch(loginSuccess({
        email: email,
        token: res.data.token,
      }));

      navigate("/products");
    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Login</h3>

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-success"
        onClick={loginUser}>
        Login
      </button>
    </div>
  );
}

export default Login;
