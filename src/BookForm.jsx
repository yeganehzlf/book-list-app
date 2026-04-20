function BookForm({ book, setBook, handleAddBook }) {
  return (
    <div className="form-row">
      <input
        type="text"
        placeholder="Enter book title"
        value={book}
        onChange={(e) => setBook(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAddBook();
          }
        }}
      />
      <button className="add-btn" onClick={handleAddBook}>
        Add Book
      </button>
    </div>
  );
}
export default BookForm;
