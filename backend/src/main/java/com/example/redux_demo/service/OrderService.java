package com.example.redux_demo.service;

import com.example.redux_demo.dto.OrderDTO;

import java.util.List;

public interface OrderService {
    List<OrderDTO> getAllOrders();
}