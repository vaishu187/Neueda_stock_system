
package com.example.demo.dto;

import com.example.demo.enums.TradeStatus;

import java.math.BigDecimal;

public class TradeRequest {
    private String stockTicker;
    private BigDecimal price;
    private int volume;
    private String buyOrSell; // BUY or SELL
    private TradeStatus statusCode; // Accept enum directly from client

    // Constructors
    public TradeRequest() {}

    public TradeRequest(String stockTicker, BigDecimal price, int volume, String buyOrSell, TradeStatus statusCode) {
        this.stockTicker = stockTicker;
        this.price = price;
        this.volume = volume;
        this.buyOrSell = buyOrSell;
        this.statusCode = statusCode;
    }

    // Getters and Setters
    public String getStockTicker() { return stockTicker; }
    public void setStockTicker(String stockTicker) { this.stockTicker = stockTicker; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public int getVolume() { return volume; }
    public void setVolume(int volume) { this.volume = volume; }

    public String getBuyOrSell() { return buyOrSell; }
    public void setBuyOrSell(String buyOrSell) { this.buyOrSell = buyOrSell; }

    public TradeStatus getStatusCode() { return statusCode; }
    public void setStatusCode(TradeStatus statusCode) { this.statusCode = statusCode; }
}
