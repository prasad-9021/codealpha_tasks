"""
stock_data.py
StockVault — Educational Stock Price Database & Metadata

IMPORTANT:
This module contains predefined stock prices for educational purposes only as required by the CodeAlpha assignment.
These are static, simulated values and NOT live market quotes.
"""

# Mandatory Hardcoded Stock Prices Dictionary (CodeAlpha Requirement)
STOCK_PRICES = {
    "AAPL": 180,
    "TSLA": 250,
    "MSFT": 300,
    "GOOGL": 150,
    "AMZN": 190,
    "NVDA": 450,
    "META": 500,
    "NFLX": 600,
    "AMD": 160,
    "INTC": 35,
    "JPM": 195,
    "JNJ": 160,
    "DIS": 115,
    "PYPL": 65
}

# Complete Stock Metadata for UI & Analytics
STOCK_METADATA = {
    "AAPL": {
        "symbol": "AAPL",
        "name": "Apple Inc.",
        "sector": "Technology",
        "price": 180
    },
    "TSLA": {
        "symbol": "TSLA",
        "name": "Tesla, Inc.",
        "sector": "Automotive",
        "price": 250
    },
    "MSFT": {
        "symbol": "MSFT",
        "name": "Microsoft Corporation",
        "sector": "Technology",
        "price": 300
    },
    "GOOGL": {
        "symbol": "GOOGL",
        "name": "Alphabet Inc.",
        "sector": "Communication Services",
        "price": 150
    },
    "AMZN": {
        "symbol": "AMZN",
        "name": "Amazon.com, Inc.",
        "sector": "Consumer Cyclical",
        "price": 190
    },
    "NVDA": {
        "symbol": "NVDA",
        "name": "NVIDIA Corporation",
        "sector": "Technology",
        "price": 450
    },
    "META": {
        "symbol": "META",
        "name": "Meta Platforms, Inc.",
        "sector": "Communication Services",
        "price": 500
    },
    "NFLX": {
        "symbol": "NFLX",
        "name": "Netflix, Inc.",
        "sector": "Communication Services",
        "price": 600
    },
    "AMD": {
        "symbol": "AMD",
        "name": "Advanced Micro Devices, Inc.",
        "sector": "Technology",
        "price": 160
    },
    "INTC": {
        "symbol": "INTC",
        "name": "Intel Corporation",
        "sector": "Technology",
        "price": 35
    },
    "JPM": {
        "symbol": "JPM",
        "name": "JPMorgan Chase & Co.",
        "sector": "Financial Services",
        "price": 195
    },
    "JNJ": {
        "symbol": "JNJ",
        "name": "Johnson & Johnson",
        "sector": "Healthcare",
        "price": 160
    },
    "DIS": {
        "symbol": "DIS",
        "name": "The Walt Disney Company",
        "sector": "Entertainment",
        "price": 115
    },
    "PYPL": {
        "symbol": "PYPL",
        "name": "PayPal Holdings, Inc.",
        "sector": "Financial Services",
        "price": 65
    }
}


def get_all_stocks():
    """Returns a list of all stock metadata dictionaries sorted by symbol."""
    return sorted(list(STOCK_METADATA.values()), key=lambda x: x["symbol"])


def get_stock_info(symbol):
    """
    Retrieves stock details for a given symbol.
    Returns metadata dict or None if invalid.
    """
    if not symbol:
        return None
    symbol_clean = str(symbol).strip().upper()
    return STOCK_METADATA.get(symbol_clean)


def is_valid_stock(symbol):
    """Checks if a stock symbol exists in our hardcoded dictionary."""
    if not symbol:
        return False
    return str(symbol).strip().upper() in STOCK_PRICES


def get_sample_demo_portfolio():
    """Returns a pre-populated list of sample holdings for instant portfolio evaluation."""
    return [
        {"symbol": "AAPL", "quantity": 10},
        {"symbol": "TSLA", "quantity": 5},
        {"symbol": "MSFT", "quantity": 8},
        {"symbol": "NVDA", "quantity": 4},
        {"symbol": "AMZN", "quantity": 12}
    ]
