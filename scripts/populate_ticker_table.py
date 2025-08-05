import json
import random
import mysql.connector
from mysql.connector import Error

# Function to connect to the database
def connect_to_db():
    try:
        connection = mysql.connector.connect(
            host='localhost',  # Change to your database host
            database='stock_portfolio',  # Change to your database name
            user='root',  # Change to your database username
            password='n3u3da!'  # Change to your database password
        )
        if connection.is_connected():
            print("Connected to the database")
        return connection
    except Error as e:
        print(f"Error while connecting to MySQL: {e}")
        return None

# Function to generate random price and quantity
def generate_random_price_and_quantity():
    price = round(random.uniform(10.0, 500.0), 2)  # Random price between 10.0 and 500.0
    quantity = random.randint(20, 100)  
    return price, quantity

# Function to load data from the JSON file
def load_data_from_json(file_path):
    with open(file_path, 'r') as file:
        data = json.load(file)
    return data

# Function to insert data into the database
def insert_data_into_db(data, connection):
    cursor = connection.cursor()
    insert_query = """
        INSERT INTO stockdata (tickerSymbol, tickerName, tickerCountry, tickerIndustry, tickerPrice, tickerQuantity)
        VALUES (%s, %s, %s, %s, %s, %s)
    """
    for item in data:
        ticker_symbol = item.get('symbol')
        ticker_name = item.get('name')
        ticker_country = item.get('country', 'Unknown')  # Use 'Unknown' if country is empty
        ticker_industry = item.get('industry', 'Unknown')  # Use 'Unknown' if industry is empty
        ticker_price, ticker_quantity = generate_random_price_and_quantity()

        # Insert the data
        cursor.execute(insert_query, (ticker_symbol, ticker_name, ticker_country, ticker_industry, ticker_price, ticker_quantity))
    
    connection.commit()
    print(f"{cursor.rowcount} rows inserted successfully.")
    cursor.close()

# Main function
def main():
    # Load data from JSON
    data = load_data_from_json('tickerInfo.json')  # Change to your file path

    # Connect to the database
    connection = connect_to_db()
    if connection:
        # Insert data into the database
        insert_data_into_db(data, connection)
        # Close the connection
        connection.close()

if __name__ == '__main__':
    main()
