package com.example.redux_demo.entity;


import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@Data
@ToString
public class DashboardStat {

    private String title;
    private int value;
    private String icon;
    private String trend;
    private String color;

    public DashboardStat(String title, int value, String icon, String trend, String color) {
        this.title = title;
        this.value = value;
        this.icon = icon;
        this.trend = trend;
        this.color = color;
    }

}