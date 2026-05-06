import Loan from "../models/Loan.js";
import Book from "../models/Book.js";
import User from "../models/User.js";

const createLoan = async ({ userId, bookId, dataDevolucao }) => {

  if (!userId || !bookId || !dataDevolucao) {
    throw new Error("userId, bookId e dataDevolucao são obrigatórios");
  }

  const user = await User.findById(userId);
  if (!user || !user.ativo) {
    throw new Error("Usuário inválido ou inativo");
  }

  const book = await Book.findById(bookId);
  if (!book) {
    throw new Error("Livro não encontrado");
  }

  if (!book.ativo) {
    throw new Error("Livro inativo");
  }

  if (book.quantidadeDisponivel <= 0) {
    throw new Error("Livro indisponível no estoque");
  }

  const existingLoan = await Loan.findOne({
    userId,
    bookId,
    status: "ativo",
  });

  if (existingLoan) {
    throw new Error("Usuário já possui esse livro emprestado");
  }

  const dataHoje = new Date();
  const dataPrevista = new Date();
  dataPrevista.setDate(dataPrevista.getDate() + Number(dataDevolucao));

  
  await Book.findByIdAndUpdate(bookId, {
    $inc: { quantidadeDisponivel: -1 },
  });


  return Loan.create({
    userId,
    bookId,
    dataEmprestimo: dataHoje,           
    dataDevolucao: dataPrevista,      
    dataPrevistaDevolucao: dataPrevista, 
    status: "ativo",
  });
};

const getAllLoans = async () => {
  return Loan.find().populate("userId bookId");
};

const getLoanById = async (id) => {
  const loan = await Loan.findById(id).populate("userId bookId");
  if (!loan) throw new Error("Empréstimo não encontrado");
  return loan;
};

const getLoansByUser = async (userId) => {
  return Loan.find({ userId }).populate("bookId");
};

const getActiveLoans = async () => {
  return Loan.find({ status: "ativo" }).populate("userId bookId");
};

const getReturnBook = async (id) => {
  const loan = await Loan.findById(id);
  if (!loan) throw new Error("Empréstimo não encontrado");

  if (loan.status === "devolvido") {
    throw new Error("Livro já foi devolvido");
  }

  const book = await Book.findById(loan.bookId);
  if (!book) throw new Error("Livro não encontrado");

  const hoje = new Date();


  loan.dataDevolucao = hoje;
  loan.status = "devolvido";

  let multa = 0;
  if (hoje > loan.dataPrevistaDevolucao) {
    const atrasoMs = hoje - loan.dataPrevistaDevolucao;
    const diasAtraso = Math.ceil(atrasoMs / (1000 * 60 * 60 * 24));
    multa = diasAtraso * 2;
  }

  loan.multa = multa;

  book.quantidadeDisponivel += 1;

  await book.save();
  await loan.save();

  return loan;
};

const getOverdueLoans = async () => {
  const hoje = new Date();
  return Loan.find({
    status: "ativo",
    dataPrevistaDevolucao: { $lt: hoje },
  }).populate("userId bookId");
};

const simulateFine = async (id) => {
  const loan = await Loan.findById(id);
  if (!loan) throw new Error("Empréstimo não encontrado");

  const hoje = new Date();
  if (hoje <= loan.dataPrevistaDevolucao) {
    return { multa: 0 };
  }

  const atrasoMs = hoje - loan.dataPrevistaDevolucao;
  const diasAtraso = Math.ceil(atrasoMs / (1000 * 60 * 60 * 24));
  const multa = diasAtraso * 2;

  return { multa };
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