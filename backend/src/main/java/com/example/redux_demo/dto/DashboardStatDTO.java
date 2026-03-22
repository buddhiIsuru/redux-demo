package com.example.redux_demo.dto;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Setter
@Getter
@Data
@ToString
public class DashboardStatDTO {

    private String title;
    private int value;
    private String icon;
    private String change;
    private String color;

    public DashboardStatDTO() {}

    public DashboardStatDTO(String title, int value, String icon, String change, String color) {
        this.title = title;
        this.value = value;
        this.icon = icon;
        this.change = change;
        this.color = color;
    }

}