import { useState } from "react";

export default function Input({ onAdd }) {
  const [data, setData] = useState({
    name: "",
    surname: "",
    email: "",
    phone: "",
  });

  function handleChange(e) {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!data.name || !data.surname || !data.email || !data.phone) {
      alert("Fill all fields!");
      return;
    }

    onAdd(data);

    setData({
      name: "",
      surname: "",
      email: "",
      phone: "",
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={data.name}
        onChange={handleChange}
        placeholder="name"
      />
      <input
        name="surname"
        value={data.surname}
        onChange={handleChange}
        placeholder="surname"
      />
      <input
        name="email"
        value={data.email}
        onChange={handleChange}
        placeholder="email"
      />
      <input
        name="phone"
        value={data.phone}
        onChange={handleChange}
        placeholder="phone"
      />
      <button type="submit">Add Info</button>
    </form>
  );
}
