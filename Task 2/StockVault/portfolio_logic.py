"""
portfolio_logic.py
StockVault — Core Portfolio Calculation, Analytics, Export & Import Logic

Contains:
- Arithmetic calculation engines (Investment = Price x Quantity)
- Allocation % calculation
- Portfolio Analytics & Concentration Meter
- Rule-based Educational Portfolio Insights Engine
- CSV / TXT Export & Import Parsers
"""

import csv
import io
from stock_data import STOCK_PRICES, STOCK_METADATA, get_stock_info, is_valid_stock


def calculate_investment(price, quantity):
    """
    Core Arithmetic Calculation (CodeAlpha Requirement #4):
    Investment = Stock Price * Quantity
    """
    if price < 0 or quantity < 0:
        raise ValueError("Price and Quantity must be non-negative.")
    return round(float(price) * float(quantity), 2)


def enrich_portfolio(raw_portfolio):
    """
    Processes raw holdings (list of dicts with 'symbol' and 'quantity')
    and computes complete portfolio metrics including price, investment, and allocation %.

    Returns:
    dict: {
        'holdings': List of enriched holding dicts,
        'total_investment': float,
        'total_stocks': int,
        'total_sectors': int,
        'largest_holding': dict or None,
        'smallest_holding': dict or None,
        'concentration': dict,
        'sector_distribution': dict
    }
    """
    if not raw_portfolio:
        return {
            'holdings': [],
            'total_investment': 0.0,
            'total_stocks': 0,
            'total_sectors': 0,
            'largest_holding': None,
            'smallest_holding': None,
            'concentration': {
                'level': 'None',
                'label': 'No Holdings',
                'max_percentage': 0.0,
                'css_class': 'badge-neutral',
                'progress_pct': 0
            },
            'sector_distribution': {}
        }

    # Step 1: Calculate individual investments and total portfolio value
    enriched_holdings = []
    total_investment = 0.0
    sector_totals = {}

    for item in raw_portfolio:
        symbol = str(item.get('symbol', '')).strip().upper()
        quantity = float(item.get('quantity', 0))

        if not is_valid_stock(symbol) or quantity <= 0:
            continue

        meta = STOCK_METADATA[symbol]
        price = meta['price']
        investment = calculate_investment(price, quantity)
        total_investment += investment

        sector = meta['sector']
        sector_totals[sector] = sector_totals.get(sector, 0.0) + investment

        enriched_holdings.append({
            'symbol': symbol,
            'company': meta['name'],
            'sector': sector,
            'quantity': quantity if quantity.is_integer() else round(quantity, 4),
            'price': price,
            'investment': investment,
            'allocation_pct': 0.0  # Will compute in Step 2
        })

    if total_investment <= 0 or not enriched_holdings:
        return {
            'holdings': [],
            'total_investment': 0.0,
            'total_stocks': 0,
            'total_sectors': 0,
            'largest_holding': None,
            'smallest_holding': None,
            'concentration': {
                'level': 'None',
                'label': 'No Holdings',
                'max_percentage': 0.0,
                'css_class': 'badge-neutral',
                'progress_pct': 0
            },
            'sector_distribution': {}
        }

    # Step 2: Compute Portfolio Allocation % (CodeAlpha Requirement #8)
    # Allocation % = Individual Investment / Total Investment * 100
    for item in enriched_holdings:
        item['allocation_pct'] = round((item['investment'] / total_investment) * 100, 1)

    # Sort holdings by investment descending
    enriched_holdings.sort(key=lambda x: x['investment'], reverse=True)

    largest_holding = enriched_holdings[0] if enriched_holdings else None
    smallest_holding = enriched_holdings[-1] if enriched_holdings else None

    # Step 3: Compute Concentration Indicator
    concentration = calculate_concentration(enriched_holdings, total_investment)

    # Step 4: Sector distribution percentages
    sector_distribution = {}
    for sector, sec_total in sector_totals.items():
        sector_distribution[sector] = {
            'amount': sec_total,
            'percentage': round((sec_total / total_investment) * 100, 1)
        }

    return {
        'holdings': enriched_holdings,
        'total_investment': round(total_investment, 2),
        'total_stocks': len(enriched_holdings),
        'total_sectors': len(sector_totals),
        'largest_holding': largest_holding,
        'smallest_holding': smallest_holding,
        'concentration': concentration,
        'sector_distribution': sector_distribution
    }


def calculate_concentration(enriched_holdings, total_investment):
    """
    Educational Concentration Meter (Requirement #11)
    0–30% largest holding -> Low concentration
    31–50% -> Moderate concentration
    Above 50% -> High concentration
    """
    if not enriched_holdings or total_investment <= 0:
        return {
            'level': 'Low',
            'label': 'No Exposure',
            'max_percentage': 0.0,
            'css_class': 'badge-neutral',
            'progress_pct': 0
        }

    max_allocation = max(item['allocation_pct'] for item in enriched_holdings)

    if max_allocation <= 30.0:
        return {
            'level': 'Low Concentration',
            'label': 'Low Risk Concentration',
            'max_percentage': max_allocation,
            'css_class': 'badge-low',
            'progress_pct': min(100, int((max_allocation / 30) * 33))
        }
    elif max_allocation <= 50.0:
        return {
            'level': 'Moderate Concentration',
            'label': 'Moderate Concentration',
            'max_percentage': max_allocation,
            'css_class': 'badge-moderate',
            'progress_pct': min(100, int(33 + ((max_allocation - 30) / 20) * 33))
        }
    else:
        return {
            'level': 'High Concentration',
            'label': 'High Risk Concentration',
            'max_percentage': max_allocation,
            'css_class': 'badge-high',
            'progress_pct': min(100, int(66 + ((max_allocation - 50) / 50) * 34))
        }


def generate_insights(enriched_data):
    """
    Rule-Based Educational Portfolio Insights Engine (Requirement #10).
    Analyzes user portfolio and generates educational observations.
    """
    holdings = enriched_data.get('holdings', [])
    total_investment = enriched_data.get('total_investment', 0.0)
    sector_dist = enriched_data.get('sector_distribution', {})

    if not holdings or total_investment <= 0:
        return [
            {
                'type': 'info',
                'title': 'Empty Portfolio',
                'message': 'Add your first holding to generate educational portfolio analytics and risk insights.'
            }
        ]

    insights = []

    # Rule 1: Largest Holding Concentration Insight
    largest = enriched_data.get('largest_holding')
    if largest:
        alloc = largest['allocation_pct']
        if alloc > 50:
            insights.append({
                'type': 'warning',
                'title': 'High Single-Stock Exposure',
                'message': f"Your largest holding ({largest['symbol']} - {largest['company']}) accounts for {alloc}% of your total portfolio. Heavy concentration in a single asset increases portfolio volatility."
            })
        elif alloc > 30:
            insights.append({
                'type': 'info',
                'title': 'Significant Core Asset',
                'message': f"Your top holding ({largest['symbol']}) comprises {alloc}% of your total investment. Consider rebalancing if you prefer broader diversification."
            })
        else:
            insights.append({
                'type': 'success',
                'title': 'Balanced Asset Distribution',
                'message': f"Your largest holding ({largest['symbol']}) is capped at {alloc}%, indicating a well-balanced distribution across individual stocks."
            })

    # Rule 2: Sector Concentration & Exposure
    tech_exposure = sector_dist.get('Technology', {}).get('percentage', 0.0)
    if tech_exposure >= 50:
        insights.append({
            'type': 'warning',
            'title': 'Heavy Sector Concentration',
            'message': f"Your portfolio has {tech_exposure}% exposure to the Technology sector. You may be sensitive to tech-sector economic cycles."
        })
    elif len(sector_dist) == 1:
        single_sector = list(sector_dist.keys())[0]
        insights.append({
            'type': 'warning',
            'title': 'Single Sector Portfolio',
            'message': f"100% of your investment is in the {single_sector} sector. Diversifying into other sectors can reduce market segment risk."
        })

    # Rule 3: Diversification Count
    num_stocks = len(holdings)
    num_sectors = len(sector_dist)

    if num_stocks == 1:
        insights.append({
            'type': 'info',
            'title': 'Single Asset Portfolio',
            'message': "You currently hold only 1 stock. Adding stocks from different industries can help spread potential risk."
        })
    elif num_stocks >= 5 and num_sectors >= 3:
        insights.append({
            'type': 'success',
            'title': 'Strong Educational Diversification',
            'message': f"You hold {num_stocks} different stocks spread across {num_sectors} distinct sectors. This demonstrates good portfolio diversification principles."
        })
    else:
        insights.append({
            'type': 'info',
            'title': 'Portfolio Diversity',
            'message': f"You currently hold {num_stocks} stocks across {num_sectors} sector(s). Explore adding assets from other sectors."
        })

    # Rule 4: Educational Summary Insight
    insights.append({
        'type': 'info',
        'title': 'Educational Note',
        'message': "These observations are dynamically computed using Python logic based on sample stock values for learning purposes."
    })

    return insights


def generate_csv(enriched_data):
    """
    CSV Export Engine (Requirement #13)
    Generates CSV formatted text containing user's portfolio holdings.
    """
    output = io.StringIO()
    writer = csv.writer(output)

    # Header
    writer.writerow(['Stock', 'Company', 'Sector', 'Quantity', 'Price', 'Investment', 'Allocation'])

    holdings = enriched_data.get('holdings', [])
    for item in holdings:
        writer.writerow([
            item['symbol'],
            item['company'],
            item['sector'],
            item['quantity'],
            item['price'],
            item['investment'],
            f"{item['allocation_pct']}%"
        ])

    return output.getvalue()


def generate_txt(enriched_data):
    """
    TXT Export Engine (Requirement #14)
    Generates clean formatted text report of user's portfolio holdings.
    """
    holdings = enriched_data.get('holdings', [])
    total_investment = enriched_data.get('total_investment', 0.0)
    total_stocks = enriched_data.get('total_stocks', 0)
    total_sectors = enriched_data.get('total_sectors', 0)
    concentration = enriched_data.get('concentration', {}).get('level', 'N/A')

    lines = []
    lines.append("==================================================")
    lines.append("           STOCKVAULT PORTFOLIO REPORT            ")
    lines.append("          Track. Analyze. Understand.             ")
    lines.append("==================================================")
    lines.append("")
    lines.append(f"Total Investment Value : INR {total_investment:,.2f}")
    lines.append(f"Total Holdings Count   : {total_stocks} Stocks")
    lines.append(f"Sectors Covered        : {total_sectors}")
    lines.append(f"Portfolio Concentration: {concentration}")
    lines.append("")
    lines.append("--------------------------------------------------")
    lines.append("HOLDINGS BREAKDOWN:")
    lines.append("--------------------------------------------------")

    for idx, item in enumerate(holdings, 1):
        lines.append(f"{idx}. {item['symbol']} - {item['company']}")
        lines.append(f"   Sector     : {item['sector']}")
        lines.append(f"   Quantity   : {item['quantity']}")
        lines.append(f"   Price      : INR {item['price']:,.2f}")
        lines.append(f"   Investment : INR {item['investment']:,.2f}")
        lines.append(f"   Allocation : {item['allocation_pct']}%")
        lines.append("")

    lines.append("--------------------------------------------------")
    lines.append("PORTFOLIO SUMMARY:")
    lines.append(f"Total Investment: INR {total_investment:,.2f}")
    lines.append(f"Total Holdings  : {total_stocks}")
    lines.append("--------------------------------------------------")
    lines.append("")
    lines.append("Generated by StockVault - Smart Portfolio Tracker")
    lines.append("Educational project - not financial advice.")
    lines.append("==================================================")

    return "\n".join(lines)


def parse_csv_import(csv_file_stream):
    """
    CSV Import & Validation Parser (Requirement #15)
    Reads uploaded CSV stream, validates headers and rows, and returns list of holdings or errors.
    """
    try:
        content = csv_file_stream.read().decode('utf-8')
        io_string = io.StringIO(content)
        reader = csv.reader(io_string)

        rows = [row for row in reader if row and any(cell.strip() for cell in row)]
        if not rows:
            return None, "Uploaded CSV file is empty."

        header = [cell.strip().lower() for cell in rows[0]]
        
        # Check required columns
        symbol_idx = -1
        qty_idx = -1

        for i, col in enumerate(header):
            if col in ['stock', 'symbol', 'ticker']:
                symbol_idx = i
            elif col in ['quantity', 'qty', 'shares']:
                qty_idx = i

        if symbol_idx == -1 or qty_idx == -1:
            return None, "CSV header must contain 'Stock' (or 'Symbol') and 'Quantity' columns."

        imported_holdings = []
        errors = []

        for row_num, row in enumerate(rows[1:], start=2):
            if len(row) <= max(symbol_idx, qty_idx):
                errors.append(f"Row {row_num}: Incomplete column data.")
                continue

            symbol_raw = row[symbol_idx].strip().upper()
            qty_raw = row[qty_idx].strip().replace(',', '')

            if not is_valid_stock(symbol_raw):
                errors.append(f"Row {row_num}: '{symbol_raw}' is not a recognized stock symbol.")
                continue

            try:
                qty = float(qty_raw)
                if qty <= 0:
                    errors.append(f"Row {row_num}: Quantity for {symbol_raw} must be greater than 0.")
                    continue
            except ValueError:
                errors.append(f"Row {row_num}: Invalid numeric quantity '{qty_raw}' for {symbol_raw}.")
                continue

            imported_holdings.append({
                'symbol': symbol_raw,
                'quantity': qty
            })

        if not imported_holdings:
            err_msg = "No valid holdings were found in the uploaded file. " + (" ".join(errors) if errors else "")
            return None, err_msg

        return imported_holdings, None

    except Exception as e:
        return None, f"Failed to parse CSV file: {str(e)}"
