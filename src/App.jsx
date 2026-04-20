import { useState, useEffect } from "react";
import "./App.css";
import BookForm from "./BookForm";

function App() {
  const [book, setBook] = useState("");
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("books");
    if (savedBooks) {
      return JSON.parse(savedBooks);
    }
    return [];
  });
  const [editingText, setEditingText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // All, Read, Unread

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const handleAddBook = () => {
    if (book.trim() === "") {
      alert("Please enter a book title");
      return;
    }
    setBooks([
      ...books,
      {
        id: Date.now(),
        title: book,
        read: false,
      },
    ]);
    setBook("");
  };

  const handleToggleRead = (idToToggle) => {
    const updatedBooks = books.map((item) => {
      if (item.id === idToToggle) {
        return {
          ...item,
          read: !item.read,
        };
      }
      return item;
    });
    setBooks(updatedBooks);
  };

  const handleDeleteBook = (idToDelete) => {
    const updatedBooks = books.filter((item) => item.id !== idToDelete);
    setBooks(updatedBooks);
  };

  const handleStartEditing = (id) => {
    const bookToEdit = books.find((item) => item.id === id);
    setEditingId(id);
    setEditingText(bookToEdit.title);
  };

  const handleSaveEdit = () => {
    const updatedBooks = books.map((item) => {
      if (item.id === editingId) {
        return {
          ...item,
          title: editingText,
        };
      }
      return item;
    });
    setBooks(updatedBooks);
    setEditingId(null);
    setEditingText("");
  };

  const handleClearRead = () => {
    const activeBooks = books.filter((item) => !item.read);
    setBooks(activeBooks);
  };

  const filteredBooks = books
    .filter((item) => {
      if (filter === "all") return true;
      if (filter === "read") return item.read;
      if (filter === "unread") return !item.read;
      return true;
    })
    .filter((item) => {
      return item.title.toLowerCase().includes(searchQuery.toLowerCase());
    });

 return (
  <div className="app">
    <h1>Book List App</h1>
    <p className="subtitle">Manage your reading list with ease</p>

    <BookForm
      book={book}
      setBook={setBook}
      handleAddBook={handleAddBook}
    />

    <div className="search-row">
      <input
        type="text"
        placeholder="Search books..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>

    <ul className="list">
      {filteredBooks.map((item) => (
        <li key={item.id} className={`book-item ${item.read ? "read" : ""}`}>
          {editingId === item.id ? (
            <>
              <input
                className="edit-input"
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
              />
              <div className="book-actions">
                <button className="save-btn" onClick={handleSaveEdit}>
                  Save
                </button>
              </div>
            </>
          ) : (
            <>
              <span
                className={`book-title ${item.read ? "read" : ""}`}
                onClick={() => handleToggleRead(item.id)}
              >
                {item.title}
              </span>

              <div className="book-actions">
                <button
                  className="read-btn"
                  onClick={() => handleToggleRead(item.id)}
                >
                  {item.read ? "Mark as Unread" : "Mark as Read"}
                </button>

                <button
                  className="edit-btn"
                  onClick={() => handleStartEditing(item.id)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteBook(item.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>

    <div className="filter-row">
      <button
        className={`filter-btn ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        className={`filter-btn ${filter === "read" ? "active" : ""}`}
        onClick={() => setFilter("read")}
      >
        Read
      </button>

      <button
        className={`filter-btn ${filter === "unread" ? "active" : ""}`}
        onClick={() => setFilter("unread")}
      >
        Unread
      </button>

      <button className="clear-btn" onClick={handleClearRead}>
        Clear Completed
      </button>
    </div>
  </div>
);
}

export default App;
