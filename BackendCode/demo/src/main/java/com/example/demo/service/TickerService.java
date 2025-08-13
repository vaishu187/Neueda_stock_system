package com.example.demo.service;

import com.example.demo.entity.Ticker;
import com.example.demo.repository.TickerRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TickerService {
    private static final Logger logger = LoggerFactory.getLogger(TickerService.class);

    private final TickerRepository tickerRepository;

    public TickerService(TickerRepository tickerRepository) {
        this.tickerRepository = tickerRepository;
    }

    // Fetch all tickers from the DB
    public List<Ticker> getAllTickers() {


        logger.info("Fetching all tickers from database");
        List<Ticker> tickers = tickerRepository.findAll();
        logger.debug("Tickers retrieved: {}", tickers);
        return tickers;
    }

    // Optional: Add single ticker
    public Ticker addTicker(Ticker ticker) {


        logger.info("Adding new ticker: {}", ticker);
        Ticker savedTicker = tickerRepository.save(ticker);
        logger.debug("Ticker saved with ID: {}", savedTicker.getId());
        return savedTicker;
    }

    // Optional: Find by symbol
    public Ticker getTickerBySymbol(String symbol) {


        logger.info("Fetching ticker with symbol: {}", symbol);
        Ticker ticker = tickerRepository.findBySymbol(symbol);
        if (ticker == null) {
            logger.warn("Ticker not found for symbol: {}", symbol);
        }
        return ticker;
    }
}

