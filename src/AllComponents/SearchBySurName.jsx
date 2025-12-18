import { useState } from "react";

export default function SearchBySurName({ onSearch }) {
  const [surname, setSurname] = useState("");

  function handleChange(e) {
    const value = e.target.value;
    setSurname(value);
    onSearch(value);
  }

  return (
    <div className="search-box">
      <input
        type="text"
        value={surname}
        onChange={handleChange}
        placeholder="Search by surname"
      />
    </div>
  );
}
