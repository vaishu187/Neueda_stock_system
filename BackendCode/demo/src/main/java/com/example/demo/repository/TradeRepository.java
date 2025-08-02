package com.example.demo.repository;

import com.example.demo.entity.Trade;
import com.example.demo.enums.TradeStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository  // Optional; Spring can detect this without @Repository as well
public interface TradeRepository extends JpaRepository<Trade, Long> {
    List<Trade> findByStatusCode(TradeStatus statusCode);
    // No additional methods needed for basic CRUD.
}
