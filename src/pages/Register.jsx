import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    localStorage.setItem("localUser", JSON.stringify(form));
    navigate("/login");
  };

  return (
    <form onSubmit={submit} className="p-6">
      <input placeholder="Username" onChange={(e)=>setForm({...form,username:e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={(e)=>setForm({...form,password:e.target.value})}/>
      <button>Register</button>
    </form>
  );
};

export default Register;
