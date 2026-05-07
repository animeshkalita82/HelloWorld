import React from 'react';
import './ExpenseSummary.css';

function ExpenseSummary({ total, categoryData }) {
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

  const sortedCategories = Object.entries(categoryData)
    .sort((a, b) => b[1] - a[1]);

  const getPercentage = (amount) => {
    if (total === 0) return 0;
    return Math.round((amount / total) * 100);
  };

  return (
    <div className="expense-summary">
      <div className="summary-header">
        <h2>Summary</h2>
      </div>

      <div className="total-card">
        <p className="total-label">Total Expenses</p>
        <p className="total-amount">${total.toFixed(2)}</p>
      </div>

      {sortedCategories.length > 0 && (
        <div className="categories-section">
          <h3>By Category</h3>
          <div className="categories-list">
            {sortedCategories.map(([category, amount]) => (
              <div key={category} className="category-item">
                <div className="category-header">
                  <span className="category-name">
                    <span className="category-emoji">{getCategoryEmoji(category)}</span>
                    {category}
                  </span>
                  <span className="category-amount">${amount.toFixed(2)}</span>
                </div>
                <div className="category-bar">
                  <div
                    className="category-progress"
                    style={{
                      width: `${getPercentage(amount)}%`,
                      background: getCategoryColor(category)
                    }}
                  />
                </div>
                <span className="category-percentage">{getPercentage(amount)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {sortedCategories.length === 0 && (
        <div className="no-data">
          <p>No expense data yet</p>
        </div>
      )}
    </div>
  );
}

function getCategoryColor(category) {
  const colors = {
    'Food': '#FF6B6B',
    'Transport': '#4ECDC4',
    'Entertainment': '#45B7D1',
    'Utilities': '#FFA07A',
    'Healthcare': '#98D8C8',
    'Shopping': '#F7DC6F',
    'Other': '#B19CD9'
  };
  return colors[category] || '#667eea';
}

export default ExpenseSummary;
