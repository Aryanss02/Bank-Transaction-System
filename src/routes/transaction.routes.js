import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import transactionController from "../controllers/transaction.controller.js";



const transactionRoutes = Router();




//POST /api/transactions
transactionRoutes.post("/", authMiddleware.authMiddleware)


// POST /api/transactions/system/initial-funds
transactionRoutes.post("/system/initial-funds", authMiddleware.authSystemUserMiddleware, transactionController.createInitialFundsTransaction)



export default transactionRoutes;