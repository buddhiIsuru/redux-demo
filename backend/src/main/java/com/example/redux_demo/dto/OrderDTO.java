package com.example.redux_demo.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@Data
@ToString
public class OrderDTO {

    private String orderCode;
    private String customerName;
    private String productName;
    private String price;
    private String status;

    public OrderDTO() {}

    public OrderDTO(String orderCode, String customerName, String productName, String price, String status) {
        this.orderCode = orderCode;
        this.customerName = customerName;
        this.productName = productName;
        this.price = price;
        this.status = status;
    }

}