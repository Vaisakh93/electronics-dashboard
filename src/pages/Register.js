import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registerUser = async () => {
    try {
      await api.post("/register", {
        user_name: userName,
        email: email,
        password: password,
      });
      alert("Registration Successful");
      navigate("/login");
    } catch {
      alert("Registration Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Register</h3>

      <input className="form-control mb-2"
        placeholder="User Name"
        onChange={(e) => setUserName(e.target.value)} />

      <input className="form-control mb-2"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-primary"
        onClick={registerUser}>
        Register
      </button>
    </div>
  );
}

export default Register;
