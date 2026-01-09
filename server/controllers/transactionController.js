import Transaction from "../models/TransactionModel.js";
import User from "../models/UserSchema.js";

export const addTransactionController = async (req, res) => {
  try {
    const {
      amount,
      category,
      transactionType,
      comment,
      userId,
    } = req.body;

   

    if (
      !amount ||
      !category ||
      !transactionType ||
      !comment
    ) {
      return res.status(408).json({
        success: false,
        messages: "Please Fill all fields",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    let newTransaction = await Transaction.create({
      amount: amount,
      category: category,
      transactionType: transactionType,
      comment: comment,
      user: userId,
    });

    user.transactions.push(newTransaction);

    user.save();

    return res.status(200).json({
      success: true,
      message: "Transaction Added Successfully",
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      messages: err.message,
    });
  }
};

export const getAllTransactionController = async (req, res) => {
  try {
    const {userId} = req.body;

    

    const user = await User.findById(userId);


    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    const transactions = await Transaction.find({});
    
    return res.status(200).json({
      success: true,
      transactions: transactions,
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      messages: err.message,
    });
  }
};


export const deleteTransactionController = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const userId = req.body.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
    const transactionElement = await Transaction.findByIdAndDelete(
      transactionId
    );

    if (!transactionElement) {
      return res.status(400).json({
        success: false,
        message: "transaction not found",
      });
    }

    const transactionArr = user.transactions.filter(
      (transaction) => transaction._id === transactionId
    );

    user.transactions = transactionArr;

    user.save();


    return res.status(200).json({
      success: true,
      message: `Transaction successfully deleted`,
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      messages: err.message,
    });
  }
};

export const updateTransactionController = async (req, res) => {
  try {
    const transactionId = req.params.id;
    const { amount, category, transactionType, comment } = req.body;


    const transaction = await Transaction.findById(transactionId).populate('user', 'transactions');
    
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    const userId = transaction.user._id;


    const updates = { updatedAt: new Date() };
    if (amount !== undefined) updates.amount = amount;
    if (category !== undefined) updates.category = category;
    if (transactionType !== undefined) updates.transactionType = transactionType;
    if (comment !== undefined) updates.comment = comment;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      transactionId, 
      updates, 
      { new: true, runValidators: true }
    ).populate('user', 'transactions');


    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    
    const transactionIndex = user.transactions.findIndex(t => t._id.toString() === transactionId);
    if (transactionIndex !== -1) {
      user.transactions[transactionIndex] = {
        _id: updatedTransaction._id,
        amount: updatedTransaction.amount,
        category: updatedTransaction.category,
        comment: updatedTransaction.comment,
        transactionType: updatedTransaction.transactionType,
        createdAt: updatedTransaction.createdAt,
        updatedAt: updatedTransaction.updatedAt
      };
      
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      transaction: updatedTransaction,
      userTransactionsUpdated: transactionIndex !== -1
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
