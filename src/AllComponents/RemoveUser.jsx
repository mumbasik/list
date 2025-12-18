export default function RemoveUser({ onRemove, id }) {
  return (
    <button className="remove-btn" onClick={() => onRemove(id)}>
      Remove
    </button>
  );
}
