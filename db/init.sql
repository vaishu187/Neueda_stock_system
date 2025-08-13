CREATE DATABASE IF NOT EXISTS trade_db;
use trade_db;
CREATE TABLE ticker (
    id INT AUTO_INCREMENT PRIMARY KEY,
    symbol VARCHAR(10) NOT NULL UNIQUE,
    company_name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    sector VARCHAR(100)
);

INSERT INTO ticker (symbol, company_name, price, sector) VALUES
('TCS', 'Tata Consultancy Services', 3789.65, 'IT'),
('INFY', 'Infosys Limited', 1498.20, 'IT'),
('RELIANCE', 'Reliance Industries', 2625.40, 'Energy'),
('HDFCBANK', 'HDFC Bank', 1647.90, 'Banking'),
('WIPRO', 'Wipro Ltd', 462.70, 'IT'),
('SBIN', 'State Bank of India', 610.50, 'Banking'),
('ITC', 'ITC Ltd', 445.10, 'FMCG'),
('AXISBANK', 'Axis Bank', 958.75, 'Banking'),
('HCLTECH', 'HCL Technologies', 1345.00, 'IT'),
('BAJFINANCE', 'Bajaj Finance', 7102.35, 'Finance');