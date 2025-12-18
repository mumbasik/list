import { useState } from "react";
import Input from "./AllComponents/InputAllInfo";
import Change from "./AllComponents/EditInfo";
import RemoveUser from "./AllComponents/RemoveUser";
import SearchBySurName from "./AllComponents/SearchBySurName";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState("");

  function addInfo(info) {
    setUsers((prev) => [...prev, info]);
  }

  function changeInfo(updatedInfo) {
    setUsers((prev) =>
      prev.map((user, index) => (index === editIndex ? updatedInfo : user))
    );
    setEditIndex(null);
  }

  function removeUser(indexToRemove) {
    setUsers((prev) => prev.filter((_, index) => index !== indexToRemove));

    if (editIndex === indexToRemove) {
      setEditIndex(null);
    }
  }

  const filteredUsers = users.filter((user) =>
    user.surname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <Input onAdd={addInfo} />

      <SearchBySurName onSearch={setSearch} />

      {editIndex !== null && users[editIndex] && (
        <Change currentInfo={users[editIndex]} onChangeInfo={changeInfo} />
      )}

      <div className="users-list">
        {filteredUsers.map((info, index) => (
          <div key={index} className="info-card">
            <h2>{info.name}</h2>
            <p>
              <strong>Name:</strong> {info.name}
            </p>
            <p>
              <strong>Surname:</strong> {info.surname}
            </p>
            <p>
              <strong>Email:</strong> {info.email}
            </p>
            <p>
              <strong>Phone:</strong> {info.phone}
            </p>
            ...
            <div className="card-actions">
              <button className="edit-btn" onClick={() => setEditIndex(index)}>
                Edit
              </button>

              <RemoveUser id={index} onRemove={removeUser} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
