import express from "express";
import loanController from "../controllers/LoanController.js";

const router = express.Router();

router.post("/", loanController.createLoan);
router.get("/", loanController.getAllLoans);

router.get("/active", loanController.getActiveLoans);
router.get("/overdue", loanController.getOverdueLoans);
router.get("/user/:userId", loanController.getLoansByUser);
router.get("/:id", loanController.getLoanById);
router.patch("/:id/return", loanController.getReturnBook);
router.get("/:id/fine/simulate", loanController.simulateFine);

export default router;


