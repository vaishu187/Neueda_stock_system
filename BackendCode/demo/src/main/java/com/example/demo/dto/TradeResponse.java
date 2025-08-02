package com.example.demo.dto;
import com.example.demo.enums.TradeStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;


import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TradeResponse {
    private Long id;
    private String stockTicker;
    private BigDecimal price;
    private int volume;
    private String buyOrSell;
    private TradeStatus statusCode;
    private LocalDateTime timestamp;

    public TradeResponse() {}

    public TradeResponse(Long id, String stockTicker, BigDecimal price, int volume,
                         String buyOrSell, TradeStatus statusCode, LocalDateTime timestamp) {
        this.id = id;
        this.stockTicker = stockTicker;
        this.price = price;
        this.volume = volume;
        this.buyOrSell = buyOrSell;
        this.statusCode = statusCode;
        this.timestamp = timestamp;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
