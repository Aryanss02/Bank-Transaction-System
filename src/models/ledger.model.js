import mongoose, { Types } from "mongoose";
import transactionModel from "./transaction.model.js";

const ledgerschema = new mongoose.Schema({

  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "account",
    required: [true, "Ledger must be associated with an account"],
    index: true,
    immutable: true
  },

  amount: {
    type: Number,
    required: [true, "Amount is required for creating a ledger entry"],
    immutable: true
  },

  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "transaction",
    required: [true, "Ledger must be assocaited with a transaction"],
    index: true,
    immutable: true
  },

  type: {
    type: String,
    enum: {
      values: ["CREDIT", "DEBIT"],
      message: "Type can be either CREDIT or DEBIT",

    },
    required: [true, "Ledger type is required"],
    immutable: true
  }


})

function preventLedgerModification() {
  throw new Error("Leger entries are immutable and cannot be modified or deleted");
}

ledgerschema.pre("findOneAndUpdate", preventLedgerModification);
ledgerschema.pre("updateOne", preventLedgerModification);
ledgerschema.pre("deleteOne", preventLedgerModification);
ledgerschema.pre("remove", preventLedgerModification);
ledgerschema.pre("deleteMany", preventLedgerModification);
ledgerschema.pre("deleteMany", preventLedgerModification);
ledgerschema.pre("findOneAndDelete", preventLedgerModification);
ledgerschema.pre("findOneAndReplace", preventLedgerModification)


const ledgerModel = mongoose.model("ledger", ledgerschema);

export default ledgerModel;