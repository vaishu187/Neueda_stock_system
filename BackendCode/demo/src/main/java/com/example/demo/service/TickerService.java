package com.example.demo.service;

import com.example.demo.entity.Ticker;
import com.example.demo.repository.TickerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TickerService {

    private final TickerRepository tickerRepository;

    public TickerService(TickerRepository tickerRepository) {
        this.tickerRepository = tickerRepository;
    }

    // Fetch all tickers from the DB
    public List<Ticker> getAllTickers() {
        return tickerRepository.findAll();
    }

    // Optional: Add single ticker
    public Ticker addTicker(Ticker ticker) {
        return tickerRepository.save(ticker);
    }

    // Optional: Find by symbol
    public Ticker getTickerBySymbol(String symbol) {
        return tickerRepository.findBySymbol(symbol);
    }
}

