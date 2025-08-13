Stock Portfolio Management System

📜 Project Overview
The Stock Portfolio Management System is a full-stack web application that allows users to manage and track their stock investments efficiently.
It enables buying and selling of stocks, maintaining trade history, tracking portfolio performance, and visualizing stock data in an interactive dashboard.
Designed for a hackathon, the project emphasizes intuitive UI, smooth data flow, and quick performance for managing real-time-like portfolio data.

The application is divided into:

Backend – Built with Java Spring Boot to handle API endpoints, business logic, and database interaction.

Frontend – Built with React for a dynamic, responsive user interface.

Database – MySQL for reliable and structured storage of trades, tickers, and user data.

🛠 Tech Stack
Frontend:

React.js

Bootstrap (UI styling)

Axios (API requests)

Backend:

Java 17

Spring Boot (REST API)

Spring Data JPA (Database access)

Database:

MySQL 8.x

Other Tools & Libraries:

Lombok (Boilerplate code reduction)

Maven (Dependency management)

Chart.js / Recharts (For stock data visualization)

🚀 Features
User Authentication

Secure login and session handling.

Stock Trade Management

Buy and sell stocks with validation.

Portfolio Dashboard

Real-time overview of current holdings and profit/loss.

Trade History

Detailed list of past trades with filtering.

Stock Price Display

Live-like prices (mock data for demo).

Data Visualization

Graphs and charts for performance tracking.

Responsive UI

Mobile-friendly and modern design.

🏗 Installation & Setup
1️⃣ Backend (Java Spring Boot + MySQL)
Prerequisites:

Java 17+

Maven

MySQL installed and running

Steps:

Clone the repository:

bash
CopyEdit
git clone <repo_url>
cd backend
Configure the MySQL database:

Create a database in MySQL:

sql
CopyEdit
CREATE DATABASE stock_portfolio;
Update application.properties with your DB credentials:

properties
CopyEdit
spring.datasource.url=jdbc:mysql://localhost:3306/stock_portfolio
spring.datasource.username=your_mysql_username
spring.datasource.password=your_mysql_password
spring.jpa.hibernate.ddl-auto=update
Build and run the backend:

bash
CopyEdit
mvn clean install
mvn spring-boot:run
The backend will run on:

arduino
CopyEdit
http://localhost:8080
2️⃣ Frontend (React + Bootstrap)
Prerequisites:

Node.js 18+

npm or yarn

Steps:

Navigate to the frontend directory:

bash
CopyEdit
cd frontend
Install dependencies:

bash
CopyEdit
npm install
Start the development server:

bash
CopyEdit
npm start
The frontend will run on:

arduino
CopyEdit
http://localhost:3000
🔗 API Endpoints Summary
Method	Endpoint	Description
GET	/api/trades	Fetch all trades
POST	/api/trades	Add a new trade
GET	/api/trades/{id}	Get trade by ID
PUT	/api/trades/{id}	Update trade by ID
DELETE	/api/trades/{id}	Delete trade by ID
GET	/api/tickers	Get list of stock tickers
GET	/api/tickers/{symbol}	Get details of a specific ticker

📌 Usage Guide
Access the App

Open http://localhost:3000 after starting both frontend and backend.

Login

Use provided credentials or register (if enabled).

Browse Stocks

View list of available stocks with their prices.

Buy/Sell

Initiate trades from the dashboard or ticker list.

Track Portfolio

View current holdings, history, and performance graphs.

Visualize

Use charts to analyze trends and portfolio distribution.