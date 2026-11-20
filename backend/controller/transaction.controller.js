import Transaction from "../models/Transaction.js";


export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch transactions", error: error.message });
  }
};


export const getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.json(transaction);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch transaction", error: error.message });
  }
};


export const createTransaction = async (req, res) => {
  try {
    const { orderId, customer, email, totalAmount, dueDate, status } = req.body;

    const transaction = new Transaction({
      orderId,
      customer,
      email,
      totalAmount,
      dueDate,
      status,
    });

    const createdTransaction = await transaction.save();
    res.status(201).json(createdTransaction);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to create transaction", error: error.message });
  }
};


export const updateTransactionStatus = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    transaction.status = req.body.status || transaction.status;
    const updatedTransaction = await transaction.save();
    res.json(updatedTransaction);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to update transaction", error: error.message });
  }
};
