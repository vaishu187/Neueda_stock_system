package com.example.demo.config;

import com.example.demo.entity.Ticker;
import com.example.demo.repository.TickerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final TickerRepository tickerRepository;

    public DataLoader(TickerRepository tickerRepository) {
        this.tickerRepository = tickerRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (tickerRepository.count() == 0) {
            tickerRepository.save(new Ticker("TCS", 3845.50));
            tickerRepository.save(new Ticker("INFY", 1465.75));
            tickerRepository.save(new Ticker("RELIANCE", 2880.20));
        }
    }
}
