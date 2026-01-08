
import './BookList.css';

function BookList({ books, onDelete, onUpdateCopies, onCategoryChange }) {
  const categories = [
    'Programming',
    'Fiction',
    'Non-Fiction',
    'Self-help',
    'Productivity',
    'Technology',
    'History',
    'Science',
  ];

  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 No books found. Click "Seed Books" to add sample data.</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h2>Available Books ({books.length})</h2>
      <div className="table-responsive">
        <table className="books-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Year</th>
              <th>Copies</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id} className="book-row">
                <td className="title">{book.title}</td>
                <td>{book.author}</td>
                <td>
                  <select
                    value={book.category}
                    onChange={(e) =>
                      onCategoryChange(book._id, e.target.value)
                    }
                    className="category-select"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="year">{book.publishedYear}</td>
                <td className="copies">
                  <span className="copy-badge">{book.availableCopies}</span>
                </td>
                <td className="actions">
                  <button
                    className="btn btn-sm btn-decrease"
                    onClick={() => onUpdateCopies(book._id, -1)}
                    disabled={book.availableCopies === 0}
                    title="Decrease copies"
                  >
                    −
                  </button>
                  <button
                    className="btn btn-sm btn-increase"
                    onClick={() => onUpdateCopies(book._id, 1)}
                    title="Increase copies"
                  >
                    +
                  </button>
                  <button
                    className="btn btn-sm btn-delete"
                    onClick={() => onDelete(book._id, book.title)}
                    disabled={book.availableCopies !== 0}
                    title={
                      book.availableCopies !== 0
                        ? 'Reduce copies to 0 first'
                        : 'Delete book'
                    }
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookList;