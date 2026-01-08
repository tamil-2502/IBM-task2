
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/books';

const bookApi = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

bookApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject({
      message,
      status: error.response?.status,
      details: error.response?.data?.details,
    });
  },
);

export const bookApiService = {
  seedBooks: () => bookApi.post('/seed'),

  getAllBooks: () => bookApi.get('/'),

  getBooksByCategory: (category) => bookApi.get(`/category/${category}`),

  getBooksAfterYear: (year) => bookApi.get(`/year/after/${year}`),

  getBookById: (id) => bookApi.get(`/${id}`),

  createBook: (bookData) => bookApi.post('/', bookData),

  updateBook: (id, updates) => bookApi.patch(`/${id}`, updates),

  deleteBook: (id) => bookApi.delete(`/${id}`),

  increaseCopies: (id, amount = 1) =>
    bookApi.patch(`/${id}`, { availableCopies: amount }),

  decreaseCopies: (id, amount = 1) =>
    bookApi.patch(`/${id}`, { availableCopies: -amount }),

  changeCategory: (id, newCategory) =>
    bookApi.patch(`/${id}`, { category: newCategory }),
};

export default bookApi;