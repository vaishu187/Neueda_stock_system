package com.example.demo.service;

import com.example.demo.dto.TradeRequest;
import com.example.demo.dto.TradeResponse;
import com.example.demo.entity.Trade;
import com.example.demo.enums.TradeStatus;
import com.example.demo.repository.TradeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.AssertionsForClassTypes.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

public class TradeServiceTest {

    @Mock
    private TradeRepository tradeRepository;

    @InjectMocks
    private TradeService tradeService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void placeOrderShouldSaveTradeAndReturnResponse() {
        TradeRequest request = new TradeRequest();
        request.setStockTicker("AAPL");
        request.setPrice(BigDecimal.valueOf(100.0));
        request.setVolume(10);
        request.setBuyOrSell("BUY");
        request.setStatusCode(TradeStatus.PENDING);

        Trade savedTrade = new Trade();
        savedTrade.setId(1L);
        savedTrade.setStockTicker("AAPL");
        savedTrade.setPrice(BigDecimal.valueOf(100.0));
        savedTrade.setVolume(10);
        savedTrade.setBuyOrSell("BUY");
        savedTrade.setStatusCode(TradeStatus.PENDING);
        savedTrade.setTimestamp(LocalDateTime.now());

        when(tradeRepository.save(any(Trade.class))).thenReturn(savedTrade);

        TradeResponse response = tradeService.placeOrder(request);

        assertThat(response.getId()).isEqualTo(1L);
        assertThat(response.getStockTicker()).isEqualTo("AAPL");
        assertThat(response.getPrice()).isEqualTo(BigDecimal.valueOf(100.0));
        assertThat(response.getVolume()).isEqualTo(10);
        assertThat(response.getBuyOrSell()).isEqualTo("BUY");
        assertThat(response.getStatusCode()).isEqualTo(TradeStatus.PENDING);
    }

    @Test
    void getAllTradesShouldReturnAllTradeResponses() {
        Trade trade1 = new Trade();
        trade1.setId(1L);
        trade1.setStockTicker("AAPL");
        trade1.setPrice(BigDecimal.valueOf(100.0));
        trade1.setVolume(10);
        trade1.setBuyOrSell("BUY");
        trade1.setStatusCode(TradeStatus.PENDING);
        trade1.setTimestamp(LocalDateTime.now());

        Trade trade2 = new Trade();
        trade2.setId(2L);
        trade2.setStockTicker("GOOG");
        trade2.setPrice(BigDecimal.valueOf(200.0));
        trade2.setVolume(5);
        trade2.setBuyOrSell("SELL");
        trade2.setStatusCode(TradeStatus.COMPLETED);
        trade2.setTimestamp(LocalDateTime.now());

        when(tradeRepository.findAll()).thenReturn(Arrays.asList(trade1, trade2));

        List<TradeResponse> responses = tradeService.getAllTrades();

        assertThat(responses).hasSize(2);
        assertThat(responses.get(0).getStockTicker()).isEqualTo("AAPL");
        assertThat(responses.get(1).getStockTicker()).isEqualTo("GOOG");
    }

    @Test
    void getTradeByIdShouldReturnTradeResponseIfExists() {
        Trade trade = new Trade();
        trade.setId(1L);
        trade.setStockTicker("AAPL");
        trade.setPrice(BigDecimal.valueOf(100.0));
        trade.setVolume(10);
        trade.setBuyOrSell("BUY");
        trade.setStatusCode(TradeStatus.PENDING);
        trade.setTimestamp(LocalDateTime.now());

        when(tradeRepository.findById(1L)).thenReturn(Optional.of(trade));

        TradeResponse response = tradeService.getTradeById(1L);

        assertThat(response.getId()).isEqualTo(1L);
        assertThat(response.getStockTicker()).isEqualTo("AAPL");
    }

    @Test
    void getTradeByIdShouldThrowExceptionIfNotFound() {
        when(tradeRepository.findById(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> tradeService.getTradeById(1L))
                .isInstanceOf(ResponseStatusException.class)
                .hasMessageContaining("Trade not found");
    }

    @Test
    void getTradeByStatusCodeShouldReturnMatchingTrades() {
        Trade trade = new Trade();
        trade.setId(1L);
        trade.setStockTicker("AAPL");
        trade.setPrice(BigDecimal.valueOf(100.0));
        trade.setVolume(10);
        trade.setBuyOrSell("BUY");
        trade.setStatusCode(TradeStatus.PENDING);
        trade.setTimestamp(LocalDateTime.now());

        when(tradeRepository.findByStatusCode(TradeStatus.PENDING)).thenReturn(List.of(trade));

        List<TradeResponse> responses = tradeService.getTradeByStatusCode(TradeStatus.PENDING);

        assertThat(responses).hasSize(1);
        assertThat(responses.get(0).getStatusCode()).isEqualTo(TradeStatus.PENDING);
        }
    }

