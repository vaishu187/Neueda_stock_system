package com.example.demo.entity;


import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "sold_trades")
public class SoldTrade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stockTicker;
    private BigDecimal purchasePrice;
    private BigDecimal sellingPrice;
    private int volume;
    private BigDecimal profitOrLoss;
    private LocalDateTime sellDate;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getStockTicker() { return stockTicker; }
    public void setStockTicker(String stockTicker) { this.stockTicker = stockTicker; }

    public BigDecimal getPurchasePrice() { return purchasePrice; }
    public void setPurchasePrice(BigDecimal purchasePrice) { this.purchasePrice = purchasePrice; }

    public BigDecimal getSellingPrice() { return sellingPrice; }
    public void setSellingPrice(BigDecimal sellingPrice) { this.sellingPrice = sellingPrice; }

    public int getVolume() { return volume; }
    public void setVolume(int volume) { this.volume = volume; }

    public BigDecimal getProfitOrLoss() { return profitOrLoss; }
    public void setProfitOrLoss(BigDecimal profitOrLoss) { this.profitOrLoss = profitOrLoss; }

    public LocalDateTime getSellDate() { return sellDate; }
    public void setSellDate(LocalDateTime sellDate) { this.sellDate = sellDate; }
}

