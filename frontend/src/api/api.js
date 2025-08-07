import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

export const getAllTrades = () => axios.get(`${API_BASE_URL}/trades`);

export const getTradeById = (id) => axios.get(`${API_BASE_URL}/trades/${id}`);

export const getTradesByStatus = (status) =>
  axios.get(`${API_BASE_URL}/trades/status/${status}`);

export const placeTrade = (tradeData) =>
  axios.post(`${API_BASE_URL}/trades`, tradeData);

export const fetchAllTickers = () => 
     axios.get(`${API_BASE_URL}/tickers`);
