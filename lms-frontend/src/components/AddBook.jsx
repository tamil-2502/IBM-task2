import { useState } from 'react';
import './AddBook.css';

function AddBook({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Programming',
    publishedYear: new Date().getFullYear(),
    availableCopies: 0,
  });

  const [errors, setErrors] = useState({});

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

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required';
    } else if (formData.author.length < 3) {
      newErrors.author = 'Author name must be at least 3 characters';
    }

    const year = parseInt(formData.publishedYear);
    if (!year || year < 1000 || year > new Date().getFullYear()) {
      newErrors.publishedYear = `Year must be between 1000 and ${new Date().getFullYear()}`;
    }

    if (formData.availableCopies < 0) {
      newErrors.availableCopies = 'Copies cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'publishedYear' || name === 'availableCopies' 
        ? parseInt(value) 
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    onAdd(formData);

    // Reset form
    setFormData({
      title: '',
      author: '',
      category: 'Programming',
      publishedYear: new Date().getFullYear(),
      availableCopies: 0,
    });
    setErrors({});
  };

  return (
    <div className="add-book">
      <h2>Add New Book</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            className={errors.title ? 'error' : ''}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
            className={errors.author ? 'error' : ''}
          />
          {errors.author && <span className="error-msg">{errors.author}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="publishedYear">Published Year *</label>
            <input
              type="number"
              id="publishedYear"
              name="publishedYear"
              value={formData.publishedYear}
              onChange={handleChange}
              min="1000"
              max={new Date().getFullYear()}
              className={errors.publishedYear ? 'error' : ''}
            />
            {errors.publishedYear && (
              <span className="error-msg">{errors.publishedYear}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="availableCopies">Available Copies</label>
            <input
              type="number"
              id="availableCopies"
              name="availableCopies"
              value={formData.availableCopies}
              onChange={handleChange}
              min="0"
              className={errors.availableCopies ? 'error' : ''}
            />
            {errors.availableCopies && (
              <span className="error-msg">{errors.availableCopies}</span>
            )}
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          ➕ Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;