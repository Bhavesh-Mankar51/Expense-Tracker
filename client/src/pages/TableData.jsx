import React, { useEffect, useState } from "react";
import { Button, Container, Form, Modal, Table } from "react-bootstrap";
import moment from "moment";
import EditNoteIcon from "@mui/icons-material/EditNote";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { deleteTransactions, editTransactions } from "../utils/ApiRequest";
import axios from "axios";

const TableData = (props) => {
  const [show, setShow] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [currId, setCurrId] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [user, setUser] = useState(null);

  const handleEditClick = (itemKey) => {
    console.log("Clicked button ID:", itemKey);
    if (props.data.length > 0) {
      const editTran = props.data.filter((item) => item._id === itemKey)[0]; 
      setCurrId(itemKey);
      setEditingTransaction(editTran); 

      setValues({
        amount: editTran.amount || "",
        category: editTran.category || "",
        transactionType: editTran.transactionType || "",
        comment: editTran.comment || "",
      });
      handleShow();
    }
  };

  const handleEditSubmit = async (e) => {

    const { data } = await axios.put(`${editTransactions}/${currId}`, {
      ...values,
    });
    console.log(data);

    if (data.success === true) {
      await handleClose();
      await setRefresh(!refresh);
      window.location.reload();
    } else {
      console.log("error");
    }
  };

  const handleDeleteClick = async (itemKey) => {
    console.log(user._id);
    console.log("Clicked button ID delete:", itemKey);
    setCurrId(itemKey);
    const { data } = await axios.post(`${deleteTransactions}/${itemKey}`, {
      userId: props.user._id,
    });


    if (data.success === true) {
      await setRefresh(!refresh);
      window.location.reload();
    } else {
      console.log("error");
    }
  };

  const [values, setValues] = useState({
    amount: "",
    category: "",
    transactionType: "",
    comment: "",
  });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setShow(false);
    setEditingTransaction(null);
    setValues({
      amount: "",
      category: "",
      transactionType: "",
      comment: "",
    });
  };

  const handleShow = () => {
    setShow(true);
  };

  useEffect(() => {
    setUser(props.user);
    setTransactions(props.data);
  }, [props.data, props.user, refresh]);

  return (
    <>
      <div className="w-full overflow-x-auto bg-white rounded-3xl shadow-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-linear-to-r from-blue-50 to-indigo-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Created At
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Comments
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-900 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm">
            {props.data.map((item) => (
              <tr
                key={item._id}
                className="hover:bg-gray-50 transition-all duration-200"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                  {moment(item.createdAt).format("DD MMM YYYY, HH:mm")}
                </td>
                <td className="px-6 py-4 font-bold text-xl text-gray-900">
                  ₹{item.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                  {item.category}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                      item.transactionType === "credit"
                        ? "bg-green-100 text-green-800 ring-1 ring-green-200"
                        : "bg-red-100 text-red-800 ring-1 ring-red-200"
                    }`}
                  >
                    {item.transactionType?.toUpperCase()}
                  </span>
                </td>

                <td
                  className="px-6 py-4 text-sm text-gray-700 max-w-xs truncate"
                  title={item.comment}
                >
                  {item.comment || "—"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">

                  <div className="flex items-center space-x-3">
                    <EditNoteIcon
                      sx={{
                        cursor: "pointer",
                        fontSize: 20,
                        color: "#3B82F6",
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                      onClick={() => handleEditClick(item._id)}
                    />
                    <DeleteForeverIcon
                      sx={{
                        color: "#EF4444",
                        cursor: "pointer",
                        fontSize: 20,
                        "&:hover": { transform: "scale(1.1)" },
                      }}
                      onClick={() => handleDeleteClick(item._id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      
      {show && editingTransaction && (
        <div className="fixed inset-0 z-10000 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in zoom-in duration-200">
          {" "}
          <div
            className="absolute inset-0 bg-transparent"
            onClick={handleClose}
          />{" "}
          <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-1 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/30 border border-white/20 animate-in slide-in-from-top-4 duration-300">
         
            <div className="p-8 pb-4 flex justify-between items-center border-b border-gray-200 bg-linear-to-r from-blue-50 to-indigo-50 rounded-t-3xl">
              {" "}
              <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                {" "}
                <EditNoteIcon sx={{ fontSize: 24, color: "#3B82F6" }} /> Update
                Transaction{" "}
              </h3>{" "}
              <button
                onClick={handleClose}
                className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                aria-label="Close"
              >
                {" "}
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />{" "}
                </svg>{" "}
              </button>{" "}
            </div>{" "}
            {/* Form */}{" "}
            <form onSubmit={handleEditSubmit} className="p-8 space-y-6">
             
              <div className="md:grid-cols-2 gap-6">
         
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    {" "}
                    Amount ($){" "}
                  </label>{" "}
                  <input
                    name="amount"
                    type="number"
                    value={values.amount || ""}
                    onChange={handleChange}
                    className="w-full p-4 border border-gray-200 rounded-2xl bg-white/80 backdrop-blur-sm focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-lg font-bold text-gray-900 shadow-sm hover:shadow-md placeholder-gray-400"
                    placeholder="0.00"
                    required
                  />{" "}
                </div>{" "}
              </div>{" "}
              {/* Row 2: Category + Type */}{" "}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {" "}
                <div>
                  {" "}
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    {" "}
                    Category{" "}
                  </label>{" "}
                  <select
                    name="category"
                    value={values.category}
                    onChange={handleChange}
                    className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer appearance-none"
                    required
                  >
                    {" "}
                    <option value="">Select Category</option>{" "}
                    <option value="Groceries"> Groceries</option>{" "}
                    <option value="Rent">Rent</option>{" "}
                    <option value="Salary">Salary</option>{" "}
                    <option value="Tip">Tip</option>{" "}
                    <option value="Food">Food</option>{" "}
                    <option value="Medical">Medical</option>{" "}
                    <option value="Utilities">Utilities</option>{" "}
                    <option value="Entertainment">Entertainment</option>{" "}
                    <option value="Transportation">Transportation</option>{" "}
                    <option value="Other">Other</option>{" "}
                  </select>{" "}
                </div>{" "}
                <div>
                  {" "}
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    {" "}
                    Type{" "}
                  </label>{" "}
                  <select
                    name="transactionType"
                    value={values.transactionType || ""}
                    onChange={handleChange}
                    className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer appearance-none"
                    required
                  >
                    {" "}
                    <option value="">Select Type</option>{" "}
                    <option value="credit">Credit</option>{" "}
                    <option value="expense">Expense</option>{" "}
                  </select>{" "}
                </div>{" "}
              </div>{" "}
              {/* Description */}{" "}
              <div>
                {" "}
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  {" "}
                  Comment (Optional){" "}
                </label>{" "}
                <textarea
                  name="comment"
                  rows={3}
                  value={values.comment || ""}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-200 rounded-2xl resize-vertical focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md placeholder-gray-400 font-medium"
                  placeholder="Add notes about this transaction..."
                />{" "}
              </div>{" "}
              {/* Buttons */}{" "}
              <div className="flex gap-4 pt-6 border-t border-gray-200">
                {" "}
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 py-4 px-8 bg-linear-to-r from-gray-100 to-gray-200 text-gray-800 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl hover:from-gray-200 hover:to-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5"
                >
                  {" "}
                  Cancel{" "}
                </button>{" "}
                <button
                  type="submit"
                  className="flex-1 py-4 px-8 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5"
                >
                  {" "}
                  Update Transaction{" "}
                </button>{" "}
              </div>{" "}
            </form>{" "}
          </div>{" "}
        </div>
      )}
    </>
  );
};

export default TableData;
