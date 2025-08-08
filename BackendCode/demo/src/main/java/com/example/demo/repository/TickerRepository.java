package com.example.demo.repository;


import com.example.demo.entity.Ticker;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TickerRepository extends JpaRepository<Ticker, Long> {
    Ticker findBySymbol(String symbol); // optional if you need lookup by symbol
}


