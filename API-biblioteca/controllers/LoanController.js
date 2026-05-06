import loanService from '../services/LoanServices.js';

const createLoan = async (req, res, next) => {
  try {
    console.log("Chegou no controller")
    const loan = await loanService.createLoan(req.body);
    res.status(201).json(loan);
  } catch (error) {
    next(error);
  }
};

const getAllLoans = async (req, res, next) => {
  try {
    const loans = await loanService.getAllLoans();
    res.json(loans);
  } catch (error) {
    next(error);
  }
};

const getLoanById = async (req, res, next) => {
  try {
    const loan = await loanService.getLoanById(req.params.id);
    res.json(loan);
  } catch (error) {
    next(error);
  }
};

const getLoansByUser = async (req, res, next) => {
  try {
    const loans = await loanService.getLoansByUser(req.params.userId);
    res.json(loans);
  } catch (error) {
    next(error);
  }
};

const getActiveLoans = async (req, res, next) => {
  try {
    const loans = await loanService.getActiveLoans();
    res.json(loans);
  } catch (error) {
    next(error);
  }
};

const getReturnBook = async (req, res, next) => {
  try {
    const result = await loanService.getReturnBook(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getOverdueLoans = async (req, res, next) => {
  try {
    const loans = await loanService.getOverdueLoans(req.params.id);
    res.json(loans);
  } catch (error) {
    next(error);
  }
};

const simulateFine = async (req, res, next) => {
  try {
    const result = await loanService.simulateFine(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export default {
  createLoan,
getAllLoans,
getLoanById,
getLoansByUser,
getActiveLoans,
getReturnBook,
getOverdueLoans,
simulateFine,
};