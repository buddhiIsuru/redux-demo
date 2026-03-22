package com.example.redux_demo.controller;

import com.example.redux_demo.dto.DashboardStatDTO;
import com.example.redux_demo.dto.OrderDTO;
import com.example.redux_demo.entity.DashboardStat;
import com.example.redux_demo.entity.OrderData;
import com.example.redux_demo.service.DashboardService;
import com.example.redux_demo.service.OrderService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard/")
@CrossOrigin("*")
public class DashboardController {

    private final DashboardService dashboardService;
    private final OrderService orderService;

    public DashboardController(DashboardService dashboardService,OrderService orderService) {
        this.dashboardService = dashboardService;
        this.orderService = orderService;
    }

    @GetMapping("summery")
    public List<DashboardStatDTO> getDashboardStats() {
        return dashboardService.getDashboardStats();
    }

    @GetMapping("recent-orders")
    public List<OrderDTO> getAllOrders() {
        return orderService.getAllOrders();
    }
}