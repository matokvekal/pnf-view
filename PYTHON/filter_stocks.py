"""
Remove symbols from allStocks.csv that exist in other CSV files
"""
import csv
from pathlib import Path

def read_symbols_from_csv(filepath, has_header=True):
    """Read symbols from a CSV file"""
    symbols = set()
    with open(filepath, 'r') as f:
        reader = csv.reader(f)
        if has_header:
            next(reader)  # Skip header
        for row in reader:
            if row and row[0].strip() and row[0].strip() != '--':
                symbols.add(row[0].strip())
    return symbols

def main():
    data_dir = Path('data')

    # Read symbols from the 4 index files
    print("Reading symbols from index files...")
    symbols_to_remove = set()

    index_files = [
        'snp500.csv',
        'nsd100.csv',
        'russle.csv',
        'dow.csv'
    ]

    for file in index_files:
        filepath = data_dir / file
        if filepath.exists():
            symbols = read_symbols_from_csv(filepath, has_header=True)
            print(f"  {file}: {len(symbols)} symbols")
            symbols_to_remove.update(symbols)
        else:
            print(f"  {file}: NOT FOUND")

    print(f"\nTotal unique symbols to remove: {len(symbols_to_remove)}")

    # Read allStocks.csv
    allstocks_file = data_dir / 'allStocks.csv'
    print(f"\nReading {allstocks_file}...")
    all_symbols = []

    with open(allstocks_file, 'r') as f:
        reader = csv.reader(f)
        for row in reader:
            if row and row[0].strip():
                all_symbols.append(row[0].strip())

    print(f"  Total symbols in allStocks.csv: {len(all_symbols)}")

    # Filter out symbols that are in the other files
    filtered_symbols = [s for s in all_symbols if s not in symbols_to_remove]

    print(f"\nFiltered symbols: {len(filtered_symbols)}")
    print(f"Removed: {len(all_symbols) - len(filtered_symbols)}")

    # Write back to allStocks.csv
    with open(allstocks_file, 'w', newline='') as f:
        writer = csv.writer(f)
        for symbol in filtered_symbols:
            writer.writerow([symbol])

    print(f"\n✓ Updated {allstocks_file}")
    print(f"  New count: {len(filtered_symbols)} symbols")

if __name__ == '__main__':
    main()
