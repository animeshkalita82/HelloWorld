import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [categoryData, setCategoryData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE_URL = 'http://localhost:8080/api';

  // Fetch all expenses
  const fetchExpenses = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/expenses`);
      setExpenses(response.data);
      
      // Fetch total
      const totalResponse = await axios.get(`${API_BASE_URL}/expenses/total`);
      setTotal(totalResponse.data);
      
      // Fetch by category
      const categoryResponse = await axios.get(`${API_BASE_URL}/expenses/by-category`);
      setCategoryData(categoryResponse.data);
    } catch (err) {
      setError('Failed to fetch expenses: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Add new expense
  const handleAddExpense = async (expenseData) => {
    try {
      await axios.post(`${API_BASE_URL}/expenses`, expenseData);
      fetchExpenses();
    } catch (err) {
      setError('Failed to add expense: ' + err.message);
      console.error(err);
    }
  };

  // Update expense
  const handleUpdateExpense = async (id, expenseData) => {
    try {
      await axios.put(`${API_BASE_URL}/expenses/${id}`, expenseData);
      fetchExpenses();
    } catch (err) {
      setError('Failed to update expense: ' + err.message);
      console.error(err);
    }
  };

  // Delete expense
  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      setError('Failed to delete expense: ' + err.message);
      console.error(err);
    }
  };

  // Load expenses on component mount
  useEffect(() => {
    fetchExpenses();
    const interval = setInterval(fetchExpenses, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>💰 Expense Calculator</h1>
          <p>Track and manage your expenses efficiently</p>
        </header>

        {error && <div className="error-message">{error}</div>}

        <div className="main-content">
          <div className="left-panel">
            <ExpenseForm onAddExpense={handleAddExpense} />
          </div>

          <div className="right-panel">
            <ExpenseSummary total={total} categoryData={categoryData} />
            
            <div className="expenses-section">
              <h2>Recent Expenses</h2>
              {loading ? (
                <p className="loading">Loading expenses...</p>
              ) : (
                <ExpenseList
                  expenses={expenses}
                  onDelete={handleDeleteExpense}
                  onUpdate={handleUpdateExpense}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
