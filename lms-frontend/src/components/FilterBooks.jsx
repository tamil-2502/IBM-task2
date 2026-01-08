import { useState } from 'react';
import './FilterBooks.css';

function FilterBooks({ onFilter, books }) {
  const [filterType, setFilterType] = useState('category');
  const [selectedCategory, setSelectedCategory] = useState('Programming');
  const [selectedYear, setSelectedYear] = useState('2015');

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

  const years = [2010, 2012, 2015, 2016, 2018, 2020, 2022, 2024];

  const handleFilterChange = () => {
    if (filterType === 'category') {
      onFilter('category', selectedCategory);
    } else {
      onFilter('year', selectedYear);
    }
  };

  const getCategoryCount = (category) => {
    return books.filter((b) => b.category === category).length;
  };

  const getYearCount = (year) => {
    return books.filter((b) => b.publishedYear > year).length;
  };

  return (
    <div className="filter-books">
      <h2>Filter Books</h2>

      <div className="filter-container">
        <div className="filter-options">
          <div className="option-group">
            <h3>Filter Type</h3>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  value="category"
                  checked={filterType === 'category'}
                  onChange={(e) => setFilterType(e.target.value)}
                />
                By Category
              </label>
              <label>
                <input
                  type="radio"
                  value="year"
                  checked={filterType === 'year'}
                  onChange={(e) => setFilterType(e.target.value)}
                />
                By Year (After)
              </label>
            </div>
          </div>

          {filterType === 'category' && (
            <div className="option-group">
              <h3>Select Category</h3>
              <div className="select-wrapper">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({getCategoryCount(cat)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {filterType === 'year' && (
            <div className="option-group">
              <h3>Select Year</h3>
              <div className="select-wrapper">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      After {year} ({getYearCount(year)} books)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <button className="btn btn-primary" onClick={handleFilterChange}>
            🔍 Apply Filter
          </button>
        </div>

        <div className="filter-stats">
          <h3>📊 Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-label">Total Books:</span>
              <span className="stat-value">{books.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Categories:</span>
              <span className="stat-value">{categories.length}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Copies:</span>
              <span className="stat-value">
                {books.reduce((sum, b) => sum + b.availableCopies, 0)}
              </span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Avg Year:</span>
              <span className="stat-value">
                {books.length > 0
                  ? (
                      books.reduce((sum, b) => sum + b.publishedYear, 0) /
                      books.length
                    ).toFixed(0)
                  : 0}
              </span>
            </div>
          </div>

          <div className="category-breakdown">
            <h4>Books by Category:</h4>
            <ul>
              {categories.map((cat) => {
                const count = getCategoryCount(cat);
                return (
                  count > 0 && (
                    <li key={cat}>
                      {cat}: <strong>{count}</strong> book{count !== 1 ? 's' : ''}
                    </li>
                  )
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterBooks;