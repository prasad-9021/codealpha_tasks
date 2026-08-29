"""
app.py
StockVault — Smart Portfolio Tracker (Flask Web Application)

Created for CodeAlpha Python Programming Internship.
Features:
- Mandatory predefined stock price dictionary
- Full Jinja2 templating with dark/light themes
- Dynamic portfolio arithmetic, allocation & risk concentration calculation
- Flask session portfolio storage
- Dynamic Chart.js visualizations
- CSV & TXT Export and Import handlers
"""

import os
from flask import (
    Flask, render_template, request, redirect, url_for,
    jsonify, session, flash, Response, make_response
)
from stock_data import (
    STOCK_PRICES, STOCK_METADATA, get_all_stocks,
    get_stock_info, is_valid_stock, get_sample_demo_portfolio
)
from portfolio_logic import (
    enrich_portfolio, generate_insights, generate_csv,
    generate_txt, parse_csv_import
)

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'stockvault-codealpha-secret-key-2026')
app.config['MAX_CONTENT_LENGTH'] = 2 * 1024 * 1024  # 2MB max import upload size


def get_current_portfolio():
    """Retrieves current portfolio list from Flask session."""
    return session.get('portfolio', [])


def save_current_portfolio(portfolio_list):
    """Saves portfolio list into Flask session."""
    session['portfolio'] = portfolio_list
    session.modified = True


@app.context_processor
def inject_global_data():
    """Provides common variables (all stock metadata) to Jinja2 templates."""
    return {
        'all_stocks': get_all_stocks(),
        'stock_prices': STOCK_PRICES
    }


# ==========================================
# PAGE ROUTES
# ==========================================

@app.route('/')
@app.route('/dashboard')
def dashboard():
    """Main Dashboard view."""
    raw_portfolio = get_current_portfolio()
    enriched = enrich_portfolio(raw_portfolio)
    insights = generate_insights(enriched)
    return render_template('index.html', portfolio=enriched, insights=insights, page='dashboard')


@app.route('/portfolio')
def portfolio_page():
    """Detailed Portfolio Management page."""
    raw_portfolio = get_current_portfolio()
    enriched = enrich_portfolio(raw_portfolio)
    return render_template('portfolio.html', portfolio=enriched, page='portfolio')


@app.route('/analytics')
def analytics_page():
    """Analytics and Insights page."""
    raw_portfolio = get_current_portfolio()
    enriched = enrich_portfolio(raw_portfolio)
    insights = generate_insights(enriched)
    return render_template('analytics.html', portfolio=enriched, insights=insights, page='analytics')


@app.route('/about')
def about_page():
    """Project Information page."""
    return render_template('about.html', page='about')


# ==========================================
# API ROUTES (AJAX & FORM ACTIONS)
# ==========================================

@app.route('/api/portfolio/add', methods=['POST'])
def add_holding():
    """Adds a new holding or updates an existing stock quantity."""
    try:
        data = request.get_json() if request.is_json else request.form

        symbol = str(data.get('symbol', '')).strip().upper()
        quantity_raw = data.get('quantity', '')

        if not symbol:
            return jsonify({'success': False, 'message': 'Please select a stock symbol.'}), 400

        if not is_valid_stock(symbol):
            return jsonify({'success': False, 'message': f"'{symbol}' is not a valid stock in our dataset."}), 400

        try:
            quantity = float(quantity_raw)
            if quantity <= 0:
                return jsonify({'success': False, 'message': 'Quantity must be greater than zero.'}), 400
            if quantity > 1000000:
                return jsonify({'success': False, 'message': 'Quantity exceeds maximum limit (1,000,000).'}), 400
        except (ValueError, TypeError):
            return jsonify({'success': False, 'message': 'Please enter a valid numeric quantity.'}), 400

        portfolio = get_current_portfolio()

        # Check if stock already exists in portfolio
        existing_index = -1
        for i, item in enumerate(portfolio):
            if item['symbol'] == symbol:
                existing_index = i
                break

        if existing_index >= 0:
            # Mode: overwrite or add. Let's update quantity to new value or add up based on edit flag
            is_edit = data.get('is_edit', False)
            if is_edit:
                portfolio[existing_index]['quantity'] = round(quantity, 4)
                action_msg = f"Updated {symbol} quantity to {quantity}."
            else:
                new_qty = portfolio[existing_index]['quantity'] + quantity
                portfolio[existing_index]['quantity'] = round(new_qty, 4)
                action_msg = f"Added {quantity} more to {symbol}. Total: {portfolio[existing_index]['quantity']}."
        else:
            portfolio.append({'symbol': symbol, 'quantity': round(quantity, 4)})
            action_msg = f"Added {symbol} ({quantity} shares) to your portfolio."

        save_current_portfolio(portfolio)
        enriched = enrich_portfolio(portfolio)

        if request.is_json:
            return jsonify({
                'success': True,
                'message': action_msg,
                'portfolio': enriched
            })

        flash(action_msg, 'success')
        return redirect(url_for('portfolio_page'))

    except Exception as e:
        if request.is_json:
            return jsonify({'success': False, 'message': f'Server error: {str(e)}'}), 500
        flash(f'An error occurred: {str(e)}', 'danger')
        return redirect(url_for('portfolio_page'))


@app.route('/api/portfolio/delete', methods=['POST'])
def delete_holding():
    """Removes a holding from the portfolio."""
    try:
        data = request.get_json() if request.is_json else request.form
        symbol = str(data.get('symbol', '')).strip().upper()

        if not symbol:
            return jsonify({'success': False, 'message': 'Symbol is required.'}), 400

        portfolio = get_current_portfolio()
        updated_portfolio = [item for item in portfolio if item['symbol'] != symbol]

        if len(updated_portfolio) == len(portfolio):
            return jsonify({'success': False, 'message': f"Holding '{symbol}' not found."}), 404

        save_current_portfolio(updated_portfolio)
        enriched = enrich_portfolio(updated_portfolio)
        msg = f"Removed {symbol} from your portfolio."

        if request.is_json:
            return jsonify({
                'success': True,
                'message': msg,
                'portfolio': enriched
            })

        flash(msg, 'info')
        return redirect(url_for('portfolio_page'))

    except Exception as e:
        if request.is_json:
            return jsonify({'success': False, 'message': f'Error: {str(e)}'}), 500
        flash(f'Error: {str(e)}', 'danger')
        return redirect(url_for('portfolio_page'))


@app.route('/api/portfolio/demo', methods=['POST'])
def load_demo_portfolio():
    """Loads pre-configured educational sample portfolio."""
    demo_data = get_sample_demo_portfolio()
    save_current_portfolio(demo_data)
    enriched = enrich_portfolio(demo_data)
    msg = "Demo portfolio loaded successfully!"

    if request.is_json:
        return jsonify({
            'success': True,
            'message': msg,
            'portfolio': enriched
        })

    flash(msg, 'success')
    return redirect(url_for('dashboard'))


@app.route('/api/portfolio/clear', methods=['POST'])
def clear_portfolio():
    """Clears all holdings from session."""
    save_current_portfolio([])
    enriched = enrich_portfolio([])
    msg = "Portfolio cleared."

    if request.is_json:
        return jsonify({
            'success': True,
            'message': msg,
            'portfolio': enriched
        })

    flash(msg, 'info')
    return redirect(url_for('portfolio_page'))


@app.route('/api/portfolio/data', methods=['GET'])
def get_portfolio_json():
    """Returns current enriched portfolio state in JSON format for charts and AJAX components."""
    portfolio = get_current_portfolio()
    enriched = enrich_portfolio(portfolio)
    insights = generate_insights(enriched)
    return jsonify({
        'success': True,
        'portfolio': enriched,
        'insights': insights
    })


# ==========================================
# EXPORT & IMPORT ROUTES
# ==========================================

@app.route('/export/csv')
def export_csv():
    """Exports portfolio as a downloadable CSV file."""
    portfolio = get_current_portfolio()
    enriched = enrich_portfolio(portfolio)
    csv_data = generate_csv(enriched)

    response = make_response(csv_data)
    response.headers["Content-Disposition"] = "attachment; filename=StockVault_Portfolio.csv"
    response.headers["Content-type"] = "text/csv"
    return response


@app.route('/export/txt')
def export_txt():
    """Exports portfolio as a clean downloadable text report."""
    portfolio = get_current_portfolio()
    enriched = enrich_portfolio(portfolio)
    txt_data = generate_txt(enriched)

    response = make_response(txt_data)
    response.headers["Content-Disposition"] = "attachment; filename=StockVault_Portfolio_Report.txt"
    response.headers["Content-type"] = "text/plain; charset=utf-8"
    return response


@app.route('/import/csv', methods=['POST'])
def import_csv():
    """Handles CSV file upload, parses content, and replaces/merges portfolio."""
    if 'csv_file' not in request.files:
        flash('No file selected.', 'danger')
        return redirect(url_for('portfolio_page'))

    file = request.files['csv_file']
    if file.filename == '':
        flash('No file selected.', 'danger')
        return redirect(url_for('portfolio_page'))

    if not file.filename.lower().endswith('.csv'):
        flash('Invalid file format. Please upload a .csv file.', 'danger')
        return redirect(url_for('portfolio_page'))

    imported_holdings, error_msg = parse_csv_import(file.stream)

    if error_msg:
        flash(error_msg, 'danger')
        return redirect(url_for('portfolio_page'))

    # Replace portfolio with imported list
    save_current_portfolio(imported_holdings)
    flash(f'Successfully imported {len(imported_holdings)} holdings from CSV!', 'success')
    return redirect(url_for('portfolio_page'))


# ==========================================
# ERROR HANDLERS
# ==========================================

@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404


@app.errorhandler(500)
def server_error(e):
    return render_template('500.html'), 500


if __name__ == '__main__':
    # Local development server execution
    app.run(host='127.0.0.1', port=5000, debug=True)
