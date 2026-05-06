import bookService from '../services/BookService.js';

const createBook = async (req, res, next) => {
  try {
    const book = await bookService.createBook(req.body);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

const getAllBooks = async (req, res, next) => {
  try {
    const books = await bookService.getAllBooks();
    res.json(books);
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const book = await bookService.getBookById(req.params.id);
    res.json(book);
  } catch (error) {
    next(error);
  }
};

const searchByTitle = async (req, res, next) => {
  try {
    const books = await bookService.searchByTitle(req.params.title);
    res.json(books);
  } catch (error) {
    next(error);
  }
};

const getByCategory = async (req, res, next) => {
  try {
    const books = await bookService.getByCategory(req.params.category);
    res.json(books);
  } catch (error) {
    next(error);
  }
};

const getAvailableBooks = async (req, res, next) => {
  try {
    const books = await bookService.getAvailableBooks();
    res.json(books);
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const book = await bookService.updateBook(req.params.id, req.body);
    res.json(book);
  } catch (error) {
    next(error);
  }
};

const deactivateBook = async (req, res, next) => {
  try {
    const result = await bookService.deactivateBook(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  createBook,
  getAllBooks,
  getBookById,
  searchByTitle,
  getByCategory,
  getAvailableBooks,
  updateBook,
  deactivateBook
};