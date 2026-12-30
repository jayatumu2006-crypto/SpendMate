
package com.spendmate.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

import org.springframework.stereotype.Service;

import com.spendmate.dto.DashboardSummaryDTO;
import com.spendmate.dto.MonthlySummaryDTO;
import com.spendmate.entity.Transaction;
import com.spendmate.repository.TransactionRepository;

@Service
public class DashboardService {

    private final TransactionRepository transactionRepository;

    // Constructor Injection
    public DashboardService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // 1. Get Overall Dashboard Summary
    public DashboardSummaryDTO getDashboardSummary() {

        List<Transaction> transactions =
                transactionRepository.findAll();

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpenses = BigDecimal.ZERO;

        for (Transaction transaction : transactions) {

            if ("INCOME".equalsIgnoreCase(transaction.getType())) {
                totalIncome = totalIncome.add(transaction.getAmount());
            }
            else if ("EXPENSE".equalsIgnoreCase(transaction.getType())) {
                totalExpenses = totalExpenses.add(transaction.getAmount());
            }
        }

        BigDecimal balance = totalIncome.subtract(totalExpenses);

        return new DashboardSummaryDTO(
                totalIncome,
                totalExpenses,
                balance,
                transactions.size()
        );
    }

    // 2. Get Monthly Summary
    public MonthlySummaryDTO getMonthlySummary(int month, int year) {

        YearMonth yearMonth = YearMonth.of(year, month);

        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        List<Transaction> transactions =
                transactionRepository.findByTransactionDateBetween(
                        startDate, endDate
                );

        BigDecimal totalIncome = BigDecimal.ZERO;
        BigDecimal totalExpenses = BigDecimal.ZERO;

        for (Transaction transaction : transactions) {

            if ("INCOME".equalsIgnoreCase(transaction.getType())) {
                totalIncome = totalIncome.add(transaction.getAmount());
            }
            else if ("EXPENSE".equalsIgnoreCase(transaction.getType())) {
                totalExpenses = totalExpenses.add(transaction.getAmount());
            }
        }

        BigDecimal balance = totalIncome.subtract(totalExpenses);

        return new MonthlySummaryDTO(
                month,
                year,
                totalIncome,
                totalExpenses,
                balance
        );
    }
}
