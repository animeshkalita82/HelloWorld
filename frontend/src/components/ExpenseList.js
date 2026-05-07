import React, { useState } from 'react';
import './ExpenseList.css';

function ExpenseList({ expenses, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEditClick = (expense) => {
    setEditingId(expense.id);
    setEditData({ ...expense });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) : value
    }));
  };

  const handleSave = (id) => {
    onUpdate(id, editData);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      'Food': '🍽️',
      'Transport': '🚗',
      'Entertainment': '🎬',
      'Utilities': '💡',
      'Healthcare': '🏥',
      'Shopping': '🛍️',
      'Other': '📌'
    };
    return emojis[category] || '📌';
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">📭</p>
        <p className="empty-text">No expenses yet. Add your first expense!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map(expense => (
        <div key={expense.id} className="expense-item">
          {editingId === expense.id ? (
            <div className="edit-form">
              <input
                type="text"
                name="description"
                value={editData.description}
                onChange={handleEditChange}
                className="edit-input"
              />
              <input
                type="number"
                name="amount"
                value={editData.amount}
                onChange={handleEditChange}
                step="0.01"
                min="0"
                className="edit-input amount-input"
              />
              <select
                name="category"
                value={editData.category}
                onChange={handleEditChange}
                className="edit-input"
              >
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Utilities">Utilities</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Shopping">Shopping</option>
                <option value="Other">Other</option>
              </select>
              <div className="edit-buttons">
                <button 
                  className="save-btn"
                  onClick={() => handleSave(expense.id)}
                >
                  Save
                </button>
                <button 
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="expense-content">
                <div className="expense-header">
                  <span className="category-emoji">{getCategoryEmoji(expense.category)}</span>
                  <div className="expense-info">
                    <h3 className="expense-description">{expense.description}</h3>
                    <p className="expense-category">{expense.category}</p>
                  </div>
                </div>
                <div className="expense-details">
                  <span className="expense-date">{formatDate(expense.date)}</span>
                  <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                </div>
              </div>
              <div className="expense-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEditClick(expense)}
                  title="Edit expense"
                >
                  ✏️
                </button>
                <button
                  className="delete-btn"
                  onClick={() => onDelete(expense.id)}
                  title="Delete expense"
                >
                  🗑️
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
