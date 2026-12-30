
package com.spendmate.dto;

import java.math.BigDecimal;

public class DashboardSummaryDTO {

    private BigDecimal totalIncome;
    private BigDecimal totalExpenses;
    private BigDecimal balance;
    private long totalTransactions;

    public DashboardSummaryDTO(
            BigDecimal totalIncome,
            BigDecimal totalExpenses,
            BigDecimal balance,
            long totalTransactions) {

        this.totalIncome = totalIncome;
        this.totalExpenses = totalExpenses;
        this.balance = balance;
        this.totalTransactions = totalTransactions;
    }

    public BigDecimal getTotalIncome() {
        return totalIncome;
    }

    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public long getTotalTransactions() {
        return totalTransactions;
    }
}
