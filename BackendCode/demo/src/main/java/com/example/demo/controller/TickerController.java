package com.example.demo.controller;

import com.example.demo.entity.Ticker;
import com.example.demo.repository.TickerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickers")
@CrossOrigin(origins = "http://localhost:3000")
public class TickerController {

    @Autowired
    private TickerRepository tickerRepository;

    @GetMapping
    public List<Ticker> getAllTickers() {
        return tickerRepository.findAll();
    }

    @PostMapping
    public Ticker createTicker(@RequestBody Ticker ticker) {
        return tickerRepository.save(ticker);
    }
}
