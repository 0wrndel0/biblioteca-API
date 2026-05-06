import adminService from '../services/adminService.js';

const getDashboard = async (req, res, next) => {
  try {
    const stats = await adminService.getDashboardStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

const getUsersWithLoans = async (req, res, next) => {
  try {
    const users = await adminService.getUsersWithActiveLoans();
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getMostBorrowed = async (req, res, next) => {
  try {
    const books = await adminService.getMostBorrowedBooks();
    res.json(books);
  } catch (error) {
    next(error);
  }
};

const getFines = async (req, res, next) => {
  try {
    const fines = await adminService.getAllFines();
    res.json(fines);
  } catch (error) {
    next(error);
  }
};

export default {
  getDashboard,
  getUsersWithLoans,
  getMostBorrowed,
  getFines
};
