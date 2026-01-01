"""
Download Point & Figure charts for all symbols to local folder
"""
import csv
import time
from pathlib import Path
from urllib.request import urlretrieve
from urllib.error import URLError

def read_symbols_from_csv(filepath, has_header=True):
    """Read symbols from CSV file"""
    symbols = []
    with open(filepath, 'r') as f:
        reader = csv.reader(f)
        if has_header:
            next(reader)  # Skip header
        for row in reader:
            if row and row[0].strip() and row[0].strip() != '--':
                symbols.append(row[0].strip())
    return symbols

def read_combined_stocks():
    """Read stocks from combined_stocks.csv with source info"""
    stocks = []
    with open('data/combined_stocks.csv', 'r') as f:
        reader = csv.reader(f)
        next(reader)  # Skip header
        for row in reader:
            if row and len(row) >= 2:
                stocks.append({'symbol': row[0].strip(), 'source': row[1].strip()})
    return stocks

def download_chart(symbol, output_dir='images'):
    """Download a single chart image"""
    import random
    import urllib.request

    base_url = 'https://stockcharts.com/pnf/chart?c='
    chart_params = 'PWTA[PA][D][F!3!!]'
    r = random.randint(1000, 9999)
    url = f"{base_url}{symbol},{chart_params}&pnf=y&r={r}"

    output_path = Path(output_dir) / f"{symbol}.png"

    try:
        # StockCharts requires a User-Agent header
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        req = urllib.request.Request(url, headers=headers)

        with urllib.request.urlopen(req) as response:
            with open(output_path, 'wb') as f:
                f.write(response.read())

        return True, None
    except URLError as e:
        return False, str(e)
    except Exception as e:
        return False, str(e)

def main():
    # Check if combined_stocks.csv exists
    combined_file = Path('data/combined_stocks.csv')
    if not combined_file.exists():
        print("❌ Error: data/combined_stocks.csv not found!")
        print("   Please run: python combine_stocks.py first")
        return

    # Load all stocks with source info
    all_stocks = read_combined_stocks()

    # Group by source
    by_source = {}
    for stock in all_stocks:
        source = stock['source']
        if source not in by_source:
            by_source[source] = []
        by_source[source].append(stock['symbol'])

    # Show menu
    print("Select which stocks to download:\n")
    print("  1. SNP500")
    print("  2. DOW")
    print("  3. NASDAQ100")
    print("  4. RUSSELL2000")
    print("  5. OTHER")
    print("  6. All stocks")
    print("  7. Custom CSV file")

    choice = input("\nEnter choice: ").strip()

    symbols_to_download = []
    download_name = "stocks"

    if choice == '1':
        symbols_to_download = by_source.get('SNP500', [])
        download_name = "SNP500"
    elif choice == '2':
        symbols_to_download = by_source.get('DOW', [])
        download_name = "DOW"
    elif choice == '3':
        symbols_to_download = by_source.get('NASDAQ100', [])
        download_name = "NASDAQ100"
    elif choice == '4':
        symbols_to_download = by_source.get('RUSSELL2000', [])
        download_name = "RUSSELL2000"
    elif choice == '5':
        symbols_to_download = by_source.get('OTHER', [])
        download_name = "OTHER"
    elif choice == '6':
        symbols_to_download = [s['symbol'] for s in all_stocks]
        download_name = "All"
    elif choice == '7':
        csv_path = input("Enter CSV file path: ").strip()
        if Path(csv_path).exists():
            symbols_to_download = read_symbols_from_csv(csv_path, has_header=True)
            download_name = Path(csv_path).stem
        else:
            print(f"❌ File not found: {csv_path}")
            return
    else:
        print("Invalid choice!")
        return

    if not symbols_to_download:
        print("❌ No symbols to download!")
        return

    # Create output directory
    output_dir = Path('images')
    output_dir.mkdir(exist_ok=True)

    # Download all charts
    print(f"\n{'='*60}")
    print(f"Downloading {len(symbols_to_download)} charts from {download_name}...")
    print(f"{'='*60}\n")

    total_success = 0
    total_failed = 0

    for i, symbol in enumerate(symbols_to_download, 1):
        success, error = download_chart(symbol, output_dir)

        if success:
            print(f"✓ [{i}/{len(symbols_to_download)}] {symbol}")
            total_success += 1
        else:
            print(f"✗ [{i}/{len(symbols_to_download)}] {symbol} - {error}")
            total_failed += 1

        # Be respectful to the server
        time.sleep(0.3)

    print(f"\n{'='*60}")
    print(f"Download complete!")
    print(f"Success: {total_success}")
    print(f"Failed: {total_failed}")
    print(f"Images saved to: {output_dir.absolute()}")
    print(f"{'='*60}")

if __name__ == '__main__':
    main()
