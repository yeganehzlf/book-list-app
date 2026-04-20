function BookItem({
  item,
  handleToggleRead,
  handleDeleteBook,
  handleStartEditing,
  handle,
}) {
  const isEditing = editingId === item.id;

  return (
    <li key={item.id}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
          />
          <button onClick={() => handleSaveEdit(item.id)}>Save</button>
        </>
      ) : (
        <>
          <span
            style={{ textDecoration: item.read ? "line-through" : "none" }}
            onClick={() => handleToggleRead(item.id)}
          >
            {item.title}
          </span>
          <button onClick={() => handleStartEditing(item.id)}>Edit</button>
          <button onClick={() => handleDeleteBook(item.id)}>Delete</button>
        </>
      )}
    </li>
  );
}

export default BookItem;
