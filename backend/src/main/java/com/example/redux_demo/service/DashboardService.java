package com.example.redux_demo.service;

import com.example.redux_demo.dto.DashboardStatDTO;

import java.util.List;

public interface DashboardService {
    List<DashboardStatDTO> getDashboardStats();
}