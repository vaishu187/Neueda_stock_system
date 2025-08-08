package com.example.demo.controller;
import com.example.demo.entity.Ticker;
import com.example.demo.service.TickerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickers")
//@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")

public class TickerController {
    private final TickerService tickerService;

    public TickerController(TickerService tickerService) {
        this.tickerService = tickerService;
    }

    @GetMapping
    public List<Ticker> getAllTickers() {
        return tickerService.getAllTickers();
    }
}

