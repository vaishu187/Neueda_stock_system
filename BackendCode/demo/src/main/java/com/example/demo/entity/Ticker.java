package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
public class Ticker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String symbol;
    private String name;
    private Double price;

    public Ticker() {}

    public Ticker(String symbol,String name, Double price) {
        this.symbol = symbol;
        this.price = price;
        this.name = name; // Assuming name is same as symbol for simplicity
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public String getSymbol() {
        return symbol;
    }

    public void setSymbol(String symbol) {
        this.symbol = symbol;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }
}
