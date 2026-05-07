package com.expense.service;

import com.expense.model.Expense;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class ExpenseService {

    @Value("${expense.file.path}")
    private String filePath;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public ExpenseService() {
        ObjectMapper mapper = new ObjectMapper();
        mapper.enable(SerializationFeature.INDENT_OUTPUT);
        mapper.findAndRegisterModules();
    }

    public List<Expense> getAllExpenses() {
        try {
            File file = new File(filePath);
            if (file.exists()) {
                Expense[] expenses = objectMapper.readValue(file, Expense[].class);
                return Arrays.asList(expenses);
            }
            return new ArrayList<>();
        } catch (IOException e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

    public Expense addExpense(Expense expense) {
        try {
            List<Expense> expenses = getAllExpenses();
            expense.setId(UUID.randomUUID().toString());
            expense.setDate(LocalDateTime.now());
            expenses.add(expense);
            saveExpenses(expenses);
            return expense;
        } catch (IOException e) {
            e.printStackTrace();
            return null;
        }
    }

    public Expense updateExpense(String id, Expense updatedExpense) {
        try {
            List<Expense> expenses = getAllExpenses();
            for (Expense expense : expenses) {
                if (expense.getId().equals(id)) {
                    expense.setDescription(updatedExpense.getDescription());
                    expense.setAmount(updatedExpense.getAmount());
                    expense.setCategory(updatedExpense.getCategory());
                    saveExpenses(expenses);
                    return expense;
                }
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
        return null;
    }

    public boolean deleteExpense(String id) {
        try {
            List<Expense> expenses = getAllExpenses();
            boolean removed = expenses.removeIf(e -> e.getId().equals(id));
            if (removed) {
                saveExpenses(expenses);
            }
            return removed;
        } catch (IOException e) {
            e.printStackTrace();
            return false;
        }
    }

    public double getTotalExpenses() {
        return getAllExpenses().stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }

    public Map<String, Double> getExpensesByCategory() {
        Map<String, Double> categoryExpenses = new HashMap<>();
        getAllExpenses().forEach(expense -> 
            categoryExpenses.merge(expense.getCategory(), expense.getAmount(), Double::sum)
        );
        return categoryExpenses;
    }

    private void saveExpenses(List<Expense> expenses) throws IOException {
        objectMapper.enable(SerializationFeature.INDENT_OUTPUT);
        objectMapper.findAndRegisterModules();
        File file = new File(filePath);
        file.getParentFile().mkdirs();
        objectMapper.writeValue(file, expenses);
    }
}
