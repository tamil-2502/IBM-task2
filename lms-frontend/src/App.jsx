
import { useState, useEffect } from 'react';
import { bookApiService } from './api/bookApi';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import FilterBooks from './components/FilterBooks';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // all, add, filter
  const [successMessage, setSuccessMessage] = useState('');

  const loadBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await bookApiService.getAllBooks();
      setBooks(response.data.data);
      setFilteredBooks(response.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedBooks = async () => {
    if (books.length > 0) {
      setError('Database already has books. Please delete all books first.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await bookApiService.seedBooks();
      setBooks(response.data.data);
      setFilteredBooks(response.data.data);
      setSuccessMessage('✅ 7 books seeded successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    setError('');
    try {
      const response = await bookApiService.createBook(bookData);
      setBooks([response.data.data, ...books]);
      setFilteredBooks([response.data.data, ...filteredBooks]);
      setSuccessMessage('✅ Book added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      setActiveTab('all');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteBook = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;

    try {
      await bookApiService.deleteBook(id);
      setBooks(books.filter((b) => b._id !== id));
      setFilteredBooks(filteredBooks.filter((b) => b._id !== id));
      setSuccessMessage(`✅ "${title}" deleted successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateCopies = async (id, delta) => {
    try {
      const response = await bookApiService.updateBook(id, {
        availableCopies: delta,
      });
      updateLocalBooks(id, response.data.data);
      setSuccessMessage('✅ Book updated!');
      setTimeout(() => setSuccessMessage(''), 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCategoryChange = async (id, newCategory) => {
    try {
      const response = await bookApiService.updateBook(id, {
        category: newCategory,
      });
      updateLocalBooks(id, response.data.data);
      setSuccessMessage('✅ Category updated!');
      setTimeout(() => setSuccessMessage(''), 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateLocalBooks = (id, updatedBook) => {
    const newBooks = books.map((b) => (b._id === id ? updatedBook : b));
    setBooks(newBooks);

    if (activeTab !== 'all') {
      const newFiltered = filteredBooks.map((b) =>
        b._id === id ? updatedBook : b,
      );
      setFilteredBooks(newFiltered);
    } else {
      setFilteredBooks(newBooks);
    }
  };

  const handleFilter = async (filterType, value) => {
    setLoading(true);
    setError('');
    try {
      let response;
      if (filterType === 'category') {
        response = await bookApiService.getBooksByCategory(value);
      } else if (filterType === 'year') {
        response = await bookApiService.getBooksAfterYear(value);
      }
      setFilteredBooks(response.data.data);
    } catch (err) {
      setError(err.message);
      setFilteredBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Library Management System</h1>
        <p>Complete CRUD Operations with MongoDB</p>
      </header>

      {successMessage && <div className="alert success">{successMessage}</div>}
      {error && <div className="alert error">{error}</div>}

      <div className="container">
        <nav className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('all');
              loadBooks();
            }}
          >
            📖 All Books
          </button>
          <button
            className={`tab-btn ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            ➕ Add Book
          </button>
          <button
            className={`tab-btn ${activeTab === 'filter' ? 'active' : ''}`}
            onClick={() => setActiveTab('filter')}
          >
            🔍 Filter Books
          </button>
          <button
            className="tab-btn seed-btn"
            onClick={handleSeedBooks}
            disabled={loading || books.length > 0}
          >
            🌱 Seed Books
          </button>
        </nav>

        {loading && <div className="loading">Loading...</div>}

        {activeTab === 'all' && (
          <BookList
            books={filteredBooks}
            onDelete={handleDeleteBook}
            onUpdateCopies={handleUpdateCopies}
            onCategoryChange={handleCategoryChange}
          />
        )}

        {activeTab === 'add' && <AddBook onAdd={handleAddBook} />}

        {activeTab === 'filter' && (
          <FilterBooks onFilter={handleFilter} books={books} />
        )}
      </div>

      <footer className="footer">
        <p>Total Books in Database: {books.length}</p>
      </footer>
    </div>
  );
}

export default App;