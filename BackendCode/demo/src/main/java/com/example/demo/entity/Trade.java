package com.example.demo.entity;

import com.example.demo.enums.TradeStatus;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "trades")
public class Trade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stockTicker;
    private BigDecimal price;
    private int volume;
    private String buyOrSell;

    @Enumerated(EnumType.STRING)
    private TradeStatus statusCode;

    private LocalDateTime timestamp;

    public Trade() {}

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