package com.example.demo.controller;

import com.example.demo.dto.TradeRequest;
import com.example.demo.dto.TradeResponse;
import com.example.demo.enums.TradeStatus;
import com.example.demo.service.TradeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/trades")
public class TradeController {

    @Autowired
    private TradeService tradeService;

    /**
     * Endpoint to place a new trade.
     * POST /api/trades
     */
    @PostMapping
    public TradeResponse placeOrder(@RequestBody TradeRequest request) {
        return tradeService.placeOrder(request);
    }

    /**
     * Endpoint to get all trade history.
     * GET /api/trades
     */
    @GetMapping
    public List<TradeResponse> getAllTrades() {
        return tradeService.getAllTrades();
    }

    /**
     * Endpoint to get a specific trade by ID.
     * GET /api/trades/{id}
     */
    @GetMapping("/{id}")
    public TradeResponse getTradeById(@PathVariable Long id) {
        return tradeService.getTradeById(id);
    }
    // TradeController.java
    @GetMapping("/status/{statusCode}")
    public List<TradeResponse> getTradeByStatusCode(@PathVariable TradeStatus statusCode) {
        return tradeService.getTradeByStatusCode(statusCode);
    }


    @PutMapping("/{id}/sell")
    public TradeResponse sellTrade(@PathVariable Long id, @RequestParam BigDecimal sellingPrice) {
        return tradeService.sellTrade(id, sellingPrice);
    }



}
