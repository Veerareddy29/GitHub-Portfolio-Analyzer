import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    email: "",

    password: "",

  });

  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]: e.target.value,

    });

  };

  const login = async () => {

    try {

      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      navigate("/dashboard");

    } catch (err) {

      alert(err.response.data.message);

    }

  };

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h2>Login</h2>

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

      <button onClick={login}>

        Login

      </button>

    </div>

  );

}