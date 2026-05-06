import User from '../models/User.js'; 
import Book from '../models/Book.js';
import Loan from '../models/Loan.js';

const getDashboardStats = async () => {
  try {
    const [
      totalUsuarios, totalUsuariosAtivos,
      totalLivros, totalLivrosAtivos, totalLivrosDisponiveis,
      totalEmprestimos, totalEmprestimosAtivos, totalEmprestimosAtrasados
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: 'ativo' }),
      Book.countDocuments(),
      Book.countDocuments({ status: 'ativo' }),
      Book.countDocuments({ status: 'disponivel' }),
      Loan.countDocuments(),
      Loan.countDocuments({ status: 'ativo' }),
      Loan.countDocuments({ 
        status: 'ativo', 
        dataDevolucaoPrevista: { $lt: new Date() } 
      })
    ]);

    const multas = await Loan.aggregate([
      { $match: { valorMulta: { $gt: 0 } } },
      { $group: { _id: null, total: { $sum: "$valorMulta" } } }
     
    ]);

    return {
      totalUsuarios, totalUsuariosAtivos,
      totalLivros, totalLivrosAtivos, totalLivrosDisponiveis,
      totalEmprestimos, totalEmprestimosAtivos, totalEmprestimosAtrasados,
      totalMultasGeradas: multas.length > 0 ? multas[0].total : 0
    };
  } catch (error) {
    throw new Error("Erro no Service ao buscar estatísticas: " + error.message);
  }
};

const getUsersWithActiveLoans = async () => {
  
  return await Loan.find({ status: 'ativo' }).populate('userId');
};

const getMostBorrowedBooks = async () => {
  return await Loan.aggregate([
    { $group: { _id: "$book", totalEmprestimos: { $sum: 1 } } },
    { $sort: { totalEmprestimos: -1 } },
    { $limit: 10 },
    {
      $lookup: {
        from: "books", 
        localField: "_id",
        foreignField: "_id",
        as: "bookDetails"
      }
    }
  ]);
};

const getAllFines = async () => {
  return await Loan.find({ valorMulta: { $gt: 0 } })
    .populate('user', 'nome email')
    .populate('book', 'titulo');
};

export default {
  getDashboardStats,
  getUsersWithActiveLoans,
  getMostBorrowedBooks,
  getAllFines
};
