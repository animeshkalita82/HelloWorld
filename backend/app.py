from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime
from uuid import uuid4

app = Flask(__name__)
CORS(app)

# Configuration
EXPENSES_FILE = 'expenses.json'

def load_expenses():
    """Load expenses from JSON file"""
    if os.path.exists(EXPENSES_FILE):
        try:
            with open(EXPENSES_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    return []

def save_expenses(expenses):
    """Save expenses to JSON file"""
    os.makedirs(os.path.dirname(EXPENSES_FILE) or '.', exist_ok=True)
    with open(EXPENSES_FILE, 'w') as f:
        json.dump(expenses, f, indent=2)

@app.route('/api/expenses', methods=['GET'])
def get_all_expenses():
    """Get all expenses"""
    expenses = load_expenses()
    return jsonify(expenses), 200

@app.route('/api/expenses', methods=['POST'])
def add_expense():
    """Add a new expense"""
    data = request.get_json()
    
    if not data or not data.get('description') or not data.get('amount'):
        return jsonify({'error': 'Missing required fields'}), 400
    
    expenses = load_expenses()
    
    new_expense = {
        'id': str(uuid4()),
        'description': data['description'],
        'amount': float(data['amount']),
        'category': data.get('category', 'Other'),
        'date': datetime.now().isoformat()
    }
    
    expenses.append(new_expense)
    save_expenses(expenses)
    
    return jsonify(new_expense), 201

@app.route('/api/expenses/<expense_id>', methods=['PUT'])
def update_expense(expense_id):
    """Update an existing expense"""
    data = request.get_json()
    expenses = load_expenses()
    
    for expense in expenses:
        if expense['id'] == expense_id:
            expense['description'] = data.get('description', expense['description'])
            expense['amount'] = float(data.get('amount', expense['amount']))
            expense['category'] = data.get('category', expense['category'])
            save_expenses(expenses)
            return jsonify(expense), 200
    
    return jsonify({'error': 'Expense not found'}), 404

@app.route('/api/expenses/<expense_id>', methods=['DELETE'])
def delete_expense(expense_id):
    """Delete an expense"""
    expenses = load_expenses()
    
    for i, expense in enumerate(expenses):
        if expense['id'] == expense_id:
            expenses.pop(i)
            save_expenses(expenses)
            return '', 204
    
    return jsonify({'error': 'Expense not found'}), 404

@app.route('/api/expenses/total', methods=['GET'])
def get_total_expenses():
    """Get total of all expenses"""
    expenses = load_expenses()
    total = sum(float(expense['amount']) for expense in expenses)
    return jsonify(total), 200

@app.route('/api/expenses/by-category', methods=['GET'])
def get_expenses_by_category():
    """Get expenses grouped by category"""
    expenses = load_expenses()
    category_data = {}
    
    for expense in expenses:
        category = expense.get('category', 'Other')
        amount = float(expense['amount'])
        category_data[category] = category_data.get(category, 0) + amount
    
    return jsonify(category_data), 200

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    print("Starting Expense Calculator Backend...")
    print("Server running on http://localhost:8080/api")
    app.run(debug=False, host='0.0.0.0', port=8080)
