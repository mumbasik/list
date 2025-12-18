import { useEffect, useState } from "react";
export default function Change({ onChangeInfo, currentInfo }) {
  const [changedData, setChangedData] = useState(currentInfo);
  useEffect(() => {
    setChangedData(currentInfo);
  }, [currentInfo]);
  const handleChange = (e) => {
    setChangedData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  function handleSubmit(e) {
    e.preventDefault();
    if (
      !changedData.name ||
      !changedData.surname ||
      !changedData.email ||
      !changedData.phone
    ) {
      alert("Fill all fields!");
      return;
    }
    onChangeInfo(changedData);
    setChangedData({
      name: "",
      surname: "",
      email: "",
      phone: "",
    });
  }

  return (
    <div className="edit-box">
      <form onSubmit={handleChange}>
        <input
          name="name"
          value={changedData.name}
          onChange={handleChange}
          placeholder="name"
        />
        <input
          name="surname"
          value={changedData.surname}
          onChange={handleChange}
          placeholder="surname"
        />
        <input
          name="email"
          value={changedData.email}
          onChange={handleChange}
          placeholder="email"
        />
        <input
          name="phone"
          value={changedData.phone}
          onChange={handleChange}
          placeholder="phone"
        />
        <button onClick={handleSubmit}>Save changes</button>
      </form>
    </div>
  );
}
