package com.example.redux_demo.service.impl;

import com.example.redux_demo.dto.DashboardStatDTO;
import com.example.redux_demo.service.DashboardService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Override
    public List<DashboardStatDTO> getDashboardStats() {
        return List.of(
                new DashboardStatDTO("Total Revenue", 4580, "DollarSign", "+12%", "bg-blue-500"),
                new DashboardStatDTO("Active Customers", 525, "Users", "+18%", "bg-purple-500"),
                new DashboardStatDTO("Total Items", 140, "Package", "+5%", "bg-orange-500"),
                new DashboardStatDTO("Sales Growth", 10, "TrendingUp", "+7%", "bg-emerald-500")
        );
    }
}