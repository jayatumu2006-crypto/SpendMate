
package com.spendmate.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.spendmate.dto.DashboardSummaryDTO;
import com.spendmate.dto.MonthlySummaryDTO;
import com.spendmate.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    // Constructor Injection
    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // 1. Get Overall Dashboard Summary
    @GetMapping("/summary")
    public DashboardSummaryDTO getDashboardSummary() {
        return dashboardService.getDashboardSummary();
    }

    // 2. Get Monthly Summary
    @GetMapping("/monthly")
    public MonthlySummaryDTO getMonthlySummary(
            @RequestParam int month,
            @RequestParam int year) {

        return dashboardService.getMonthlySummary(month, year);
    }
}
