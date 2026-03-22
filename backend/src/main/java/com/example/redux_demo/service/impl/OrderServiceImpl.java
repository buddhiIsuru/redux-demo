package com.example.redux_demo.service.impl;

import com.example.redux_demo.dto.OrderDTO;
import com.example.redux_demo.service.OrderService;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Override
    public List<OrderDTO> getAllOrders() {
        return Arrays.asList(
                new OrderDTO("#ORD-5542", "Alex Rivera", "MacBook Pro", "$2,499", "Completed"),
                new OrderDTO("#ORD-5543", "Sarah Chen", "iPhone 15", "$999", "Processing"),
                new OrderDTO("#ORD-5544", "James Wilson", "Logitech Mouse", "$89", "Pending")
        );
    }
}