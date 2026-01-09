import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AnimatedContent from "../components/AnimatedContent";
import { addTransaction, getTransactions } from "../utils/ApiRequest";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Spinner1 from "../components/Spinner";
import TableData from "./TableData";

import "react-datepicker/dist/react-datepicker.css";
import  Navbar  from "../components/Navbar";



const Home = () => {
  const navigate = useNavigate();


  const toastOptions = {
    position: "bottom-right",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: false,
    draggable: true,
    progress: undefined,
    theme: "dark",
  };
  const [cUser, setcUser] = useState();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [frequency, setFrequency] = useState("7");
  const [type, setType] = useState("all");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [view, setView] = useState("table");


  const handleStartChange = (date) => {
    setStartDate(date);
  };


  const handleEndChange = (date) => {
    setEndDate(date);
  };


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  useEffect(() => {
    const avatarFunc = async () => {
      if (localStorage.getItem("user")) {
        const user = JSON.parse(localStorage.getItem("user"));
        

        setcUser(user);
        setRefresh(true);
      } else {
        navigate("/login");
      }
    };


    avatarFunc();
  }, [navigate]);


  const [values, setValues] = useState({
    amount: "",
    category: "",
    transactionType: "",
    comment: "",
  });


  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };


  const handleChangeFrequency = (e) => {
    setFrequency(e.target.value);
  };


  const handleSetType = (e) => {
    setType(e.target.value);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    const { amount, category,  transactionType, comment} =
      values;


    if (
      !amount ||
      !category ||
      !transactionType ||
      !comment 
    ) {
      toast.error("Please enter all the fields", toastOptions);
    }
    setLoading(true);


    const { data } = await axios.post(addTransaction, {
      amount: amount,
      category: category,
      transactionType: transactionType,
      comment: comment,
      userId: cUser._id,
    });


    if (data.success === true) {
      toast.success(data.message, toastOptions);
      handleClose();
      setRefresh(!refresh);
    } else {
      toast.error(data.message, toastOptions);
    }


    setLoading(false);
  };


  const handleReset = () => {
    setType("all");
    setStartDate(null);
    setEndDate(null);
    setFrequency("7");
  };



  



  useEffect(() => {
    const fetchAllTransactions = async () => {
      try {
        setLoading(true);
        
        const { data } = await axios.post(getTransactions, {
          userId: cUser._id,
        });
   
  
        setTransactions(data.transactions);
  
        setLoading(false);
      } catch (err) {
        
        setLoading(false);
      }
    };


    fetchAllTransactions();
  }, [refresh, frequency, endDate, type, startDate]);


  const handleTableClick = (e) => {
    setView("table");
  };


  const handleChartClick = (e) => {
    setView("chart");
  };


  return (
  <>
    <Navbar />
    
    {loading ? (
     <div className="fixed inset-0 z-50 mt-8 flex items-center justify-center bg-white/80 dark:bg-black/50 backdrop-blur-sm">
  <Spinner1 />
</div>

    ) : (
        <AnimatedContent direction="vertical">
                    <div>
                      
                    
      <div className="min-h-screen mt-20 bg-linear-to-b from-green-50 via-green-50 to-green-300 py-8 px-4 sm:px-6 lg:px-8"
>
        <div className="max-w-7xl mx-auto">
          

<div className="mb-8  p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  
  <div className="flex  sm:flex-row gap-3 items-center w-full sm:w-auto">
    
    <button 
      onClick={handleShow} 
      className="px-8 py-4   text-white font-semibold text-lg rounded-2xl shadow-lg bg-green-500  focus:outline-none  transition-all duration-300 active:scale-[0.98] hover:-translate-y-1 flex-1 sm:flex-none"
    >
      + Add New
    </button>

  </div>
</div>

          {show && (
            <div className="fixed inset-0 z-1000 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in zoom-in duration-200">
              <div className="absolute inset-0 bg-transparent" onClick={handleClose} />
              <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-1 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/30 border border-white/20 animate-in slide-in-from-top-4 duration-300">
  
                <div className="p-8 pb-6 flex justify-between items-center border-b border-gray-200 bg-linear-to-r from-emerald-50 to-teal-50 rounded-t-3xl">
                  <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                    <div className="w-10 h-10 bg-linear-to-r from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                      +
                    </div>
                    Add New Transaction
                  </h3>
                  <button 
                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500"
                    onClick={handleClose}
                    aria-label="Close modal"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
    
                <form onSubmit={handleSubmit} className="p-8 space-y-6">

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Amount ($)</label>
                      <input
                        name="amount"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={values.amount || ''}
                        onChange={handleChange}
                        className="w-full p-5 border border-gray-200 rounded-2xl bg-white/80 backdrop-blur-sm focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 text-lg font-bold shadow-sm hover:shadow-md placeholder-gray-400"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                      <select 
                        name="category" 
                        value={values.category || ''} 
                        onChange={handleChange}
                        className="w-full p-5 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer appearance-none"
                        required
                      >
                        <option value="">Choose Category</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Rent">Rent</option>
                        <option value="Salary">Salary</option>
                        <option value="Food">Food</option>
                        <option value="Medical">Medical</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Transportation">Transportation</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>


                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Type</label>
                      <select 
                        name="transactionType" 
                        value={values.transactionType || ''} 
                        onChange={handleChange}
                        className="w-full p-5 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md cursor-pointer appearance-none"
                        required
                      >
                        <option value="">Select Type</option>
                        <option value="expense">Expense</option>
                        <option value="credit">Credit</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Comment (Optional)</label>
                    <textarea
                      name="comment"
                      rows={4}
                      placeholder="Add notes about this transaction..."
                      value={values.comment || ''}
                      onChange={handleChange}
                      className="w-full p-5 border border-gray-200 rounded-2xl resize-vertical focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md placeholder-gray-400 font-medium"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex-1 py-5 px-8 bg-linear-to-r from-gray-100 to-gray-200 text-gray-800 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl hover:from-gray-200 hover:to-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 active:scale-[0.98]"
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex-1 py-5 px-8 font-semibold text-lg rounded-2xl shadow-lg focus:outline-none focus:ring-4 transition-all duration-300 active:scale-[0.98] ${
                        loading
                          ? 'bg-gray-400 cursor-not-allowed shadow-none'
                          : 'bg-linear-to-r from-emerald-600 to-teal-700 hover:shadow-xl hover:from-emerald-700 hover:to-teal-800 focus:ring-emerald-500/50 text-white hover:-translate-y-1'
                      }`}
                    >
                      {loading ? 'Adding...' : 'Add Transaction'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="space-y-6">
            <TableData data={transactions} user={cUser} refresh={refresh} onRefresh={() => setRefresh(!refresh)} />
          </div>


          <ToastContainer 
            position="bottom-right"
            autoClose={2000}
            hideProgressBar={false}
            closeOnClick
            pauseOnHover={false}
            draggable
            theme="dark"
            className="toast-container-custom"
            toastClassName="toast-custom"
          />
        </div>
      </div>
      </div>
                  </AnimatedContent>  
    )}
  </>
);


};


export default Home;
