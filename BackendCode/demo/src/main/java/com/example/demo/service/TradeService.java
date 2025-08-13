package com.example.demo.service;

import com.example.demo.dto.TradeRequest;
import com.example.demo.dto.TradeResponse;
import com.example.demo.entity.SoldTrade;
import com.example.demo.entity.Trade;
import com.example.demo.enums.TradeStatus;
import com.example.demo.exception.InvalidTradeOperationException;
import com.example.demo.repository.SoldTradeRepository;
import com.example.demo.repository.TradeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TradeService {

    private static final Logger logger = LoggerFactory.getLogger(TradeService.class);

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
        logger.info("Placing new trade order: {}", request);
        Trade trade = new Trade();
        trade.setStockTicker(request.getStockTicker());
        trade.setPrice(request.getPrice());
        trade.setVolume(request.getVolume());
        trade.setBuyOrSell(request.getBuyOrSell());
        trade.setStatusCode(request.getStatusCode());
        trade.setTimestamp(LocalDateTime.now());

        Trade savedTrade = tradeRepository.save(trade);
        logger.debug("Trade saved: {}", savedTrade);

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
        logger.info("Fetching all trades");
        return tradeRepository.findAll().stream()
                .map(t -> {
                    logger.debug("Processing trade: {}", t);
                    return new TradeResponse(
                            t.getId(),
                            t.getStockTicker(),
                            t.getPrice(),
                            t.getVolume(),
                            t.getBuyOrSell(),
                            t.getStatusCode(),
                            t.getTimestamp()
                    );
                })
                .collect(Collectors.toList());
    }

    public TradeResponse getTradeById(Long id) {
        logger.info("Fetching trade by ID: {}", id);
        Trade trade = tradeRepository.findById(id)
                .orElseThrow(() -> {
                    logger.error("Trade not found with ID: {}", id);
                    return new ResponseStatusException(HttpStatus.NOT_FOUND, "Trade not found");
                });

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
        logger.info("Fetching trades with status: {}", statusCode);
        List<Trade> trades = tradeRepository.findByStatusCode(statusCode);
        return trades.stream()
                .map(t -> {
                    logger.debug("Processing trade: {}", t);
                    return new TradeResponse(
                            t.getId(),
                            t.getStockTicker(),
                            t.getPrice(),
                            t.getVolume(),
                            t.getBuyOrSell(),
                            t.getStatusCode(),
                            t.getTimestamp()
                    );
                }).collect(Collectors.toList());
    }

    public TradeResponse sellTrade(Long tradeId) {
        logger.info("Selling trade with ID: {}", tradeId);
        Trade trade = tradeRepository.findById(tradeId)
                .orElseThrow(() -> {
                    logger.error("Trade not found with ID: {}", tradeId);
                    return new ResponseStatusException(HttpStatus.NOT_FOUND, "Trade not found");
                });

        if ("SELL".equalsIgnoreCase(trade.getBuyOrSell())) {
            logger.warn("Attempt to sell an already sold trade: {}", tradeId);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Trade is already sold");
        }

        trade.setBuyOrSell("SELL");
        trade.setStatusCode(TradeStatus.COMPLETED);
        trade.setTimestamp(LocalDateTime.now());

        Trade updatedTrade = tradeRepository.save(trade);
        logger.debug("Trade updated to SELL: {}", updatedTrade);

        return new TradeResponse(
                updatedTrade.getId(),
                updatedTrade.getStockTicker(),
                updatedTrade.getPrice(),
                updatedTrade.getVolume(),
                updatedTrade.getBuyOrSell(),
                updatedTrade.getStatusCode(),
                updatedTrade.getTimestamp()
        );
    }

    @Autowired
    private SoldTradeRepository soldTradeRepository;

    public TradeResponse sellTrade(Long tradeId, BigDecimal sellingPrice) {
        logger.info("Selling trade with ID: {} at price: {}", tradeId, sellingPrice);
        Trade trade = tradeRepository.findById(tradeId)
                .orElseThrow(() -> {
                    logger.error("Trade not found with ID: {}", tradeId);
                    return new ResponseStatusException(HttpStatus.NOT_FOUND, "Trade not found");
                });

        if ("SELL".equalsIgnoreCase(trade.getBuyOrSell())) {
            logger.warn("Attempt to sell an already sold trade: {}", tradeId);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Trade is already sold");
        }

        trade.setBuyOrSell("SELL");
        trade.setStatusCode(TradeStatus.COMPLETED);
        trade.setTimestamp(LocalDateTime.now());
        tradeRepository.save(trade);

        BigDecimal purchasePrice = trade.getPrice();
        BigDecimal pl = sellingPrice.subtract(purchasePrice)
                .multiply(BigDecimal.valueOf(trade.getVolume()));

        logger.debug("Calculated Profit/Loss: {}", pl);

        SoldTrade soldTrade = new SoldTrade();
        soldTrade.setStockTicker(trade.getStockTicker());
        soldTrade.setPurchasePrice(purchasePrice);
        soldTrade.setSellingPrice(sellingPrice);
        soldTrade.setVolume(trade.getVolume());
        soldTrade.setProfitOrLoss(pl);
        soldTrade.setSellDate(LocalDateTime.now());
        soldTradeRepository.save(soldTrade);

        logger.debug("Sold trade record saved: {}", soldTrade);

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



}
