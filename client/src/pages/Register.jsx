import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async () => {
    try {

      await API.post("/auth/register", form);

      alert("Registration Successful");

      navigate("/login");

    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        name="name"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        name="email"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        name="password"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={register}>
        Register
      </button>

    </div>
  );
}