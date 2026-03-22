package com.example.redux_demo.entity;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@Data
@ToString
public class OrderData {

    private String id;
    private String customer;
    private String item;
    private String amount;
    private String status;

    public OrderData(String id, String customer, String item, String amount, String status) {
        this.id = id;
        this.customer = customer;
        this.item = item;
        this.amount = amount;
        this.status = status;
    }
}
