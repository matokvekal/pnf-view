"""
Combine all stocks from the 5 CSV files with source information
"""
import csv
from pathlib import Path

def read_symbols_from_csv(filepath, has_header=True):
    """Read symbols from a CSV file"""
    symbols = []
    with open(filepath, 'r') as f:
        reader = csv.reader(f)
        if has_header:
            next(reader)  # Skip header
        for row in reader:
            if row and row[0].strip() and row[0].strip() != '--':
                symbols.append(row[0].strip())
    return symbols

def main():
    data_dir = Path('data')

    # Define all stock files with their display names
    stock_files = {
        'snp500.csv': 'SNP500',
        'dow.csv': 'DOW',
        'nsd100.csv': 'NASDAQ100',
        'russle.csv': 'RUSSELL2000',
        'allStocks.csv': 'OTHER'
    }

    all_stocks = []

    print("Reading symbols from all files...\n")

    for filename, source in stock_files.items():
        filepath = data_dir / filename
        if filepath.exists():
            has_header = filename != 'allStocks.csv'
            symbols = read_symbols_from_csv(filepath, has_header=has_header)
            print(f"{source:15} ({filename:20}): {len(symbols):5} symbols")

            for symbol in symbols:
                all_stocks.append({
                    'symbol': symbol,
                    'source': source
                })
        else:
            print(f"{source:15} ({filename:20}): NOT FOUND")

    print(f"\n{'='*60}")
    print(f"Total stocks collected: {len(all_stocks)}")

    # Write combined CSV
    output_file = data_dir / 'combined_stocks.csv'
    with open(output_file, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['symbol', 'source'])
        for stock in all_stocks:
            writer.writerow([stock['symbol'], stock['source']])

    print(f"✓ Created {output_file}")
    print(f"  Total: {len(all_stocks)} stocks with source information")

    # Show breakdown by source
    print(f"\n{'='*60}")
    print("Breakdown by source:")
    from collections import Counter
    sources = Counter(stock['source'] for stock in all_stocks)
    for source, count in sorted(sources.items()):
        print(f"  {source:15}: {count:5} stocks")

if __name__ == '__main__':
    main()
