package com.example.demo.service;

import com.example.demo.dto.TradeRequest;
import com.example.demo.dto.TradeResponse;
import com.example.demo.entity.Trade;
import com.example.demo.enums.TradeStatus;
import com.example.demo.exception.InvalidTradeOperationException;
import com.example.demo.repository.TradeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TradeService {

    @Autowired
    private TradeRepository tradeRepository;

    public TradeResponse placeOrder(TradeRequest request) {

//        if("SELL".equalsIgnoreCase(request.getBuyOrSell())){
//            boolean hasBuy = tradeRepository.existsByStockTickerAndBuyOrSellIgnoreCase(
//                    request.getStockTicker(), "BUY");
//
//            if(!hasBuy){
//                throw new InvalidTradeOperationException("Cannot sell stock ' "+request.getStockTicker()+" 'without a buy order");
//            }
//        }
        Trade trade = new Trade();
        trade.setStockTicker(request.getStockTicker());
        trade.setPrice(request.getPrice());
        trade.setVolume(request.getVolume());
        trade.setBuyOrSell(request.getBuyOrSell());
        trade.setStatusCode(request.getStatusCode());
        trade.setTimestamp(LocalDateTime.now());

        Trade savedTrade = tradeRepository.save(trade);

        return new TradeResponse(
                savedTrade.getId(),
                savedTrade.getStockTicker(),
                savedTrade.getPrice(),
                savedTrade.getVolume(),
                savedTrade.getBuyOrSell(),
                savedTrade.getStatusCode(),
                savedTrade.getTimestamp()
        );
    }

    public List<TradeResponse> getAllTrades() {
        return tradeRepository.findAll().stream()
                .map(t -> new TradeResponse(
                        t.getId(),
                        t.getStockTicker(),
                        t.getPrice(),
                        t.getVolume(),
                        t.getBuyOrSell(),
                        t.getStatusCode(),
                        t.getTimestamp()))
                .collect(Collectors.toList());
    }

    public TradeResponse getTradeById(Long id) {
        Trade trade = tradeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trade not found"));

        return new TradeResponse(
                trade.getId(),
                trade.getStockTicker(),
                trade.getPrice(),
                trade.getVolume(),
                trade.getBuyOrSell(),
                trade.getStatusCode(),
                trade.getTimestamp()
        );
    }

    // TradeService.java
    public List<TradeResponse> getTradeByStatusCode(TradeStatus statusCode) {
        List<Trade> trades = tradeRepository.findByStatusCode(statusCode);
        return trades.stream()
                .map(t -> new TradeResponse(
                        t.getId(),
                        t.getStockTicker(),
                        t.getPrice(),
                        t.getVolume(),
                        t.getBuyOrSell(),
                        t.getStatusCode(),
                        t.getTimestamp()
                )).collect(Collectors.toList());
    }

}
