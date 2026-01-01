import React, { useState, useEffect, useRef } from 'react';
import { useStockStore } from '../store/useStockStore';
import { Search, Check } from 'lucide-react';
import './StockSearch.css';

const StockSearch: React.FC = () => {
    const {
        stocks,
        checkedSymbols,
        toggleSymbol
    } = useStockStore();

    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);

    const filteredStocks = stocks
        .filter(s => {
            if (!s.symbol.toLowerCase().includes(query.toLowerCase())) return false;
            // Optionally filter by source? No, usually global search searches everything.
            return true;
        })
        .slice(0, 10); // Limit results

    const handleSelect = (symbol: string) => {
        // 1. Ensure it's checked (added to selection)
        if (!checkedSymbols.has(symbol)) {
            toggleSymbol(symbol);
        }

        // 2. Clear Search
        setQuery('');
        setIsOpen(false);

        // 3. Scroll to it using shared ref/store (TODO: Implement virtualization scroll)
        // For now, we just rely on filtering or user manual scroll as document.getElementById won't work for virtualized items
        /*
        setTimeout(() => {
            const element = document.getElementById(`chart-${symbol}`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                element.style.boxShadow = '0 0 20px rgba(74, 158, 255, 0.8)';
                setTimeout(() => element.style.boxShadow = '', 2000);
            } else {
                console.log('Element not found - maybe filtered out?');
            }
        }, 100);
        */
    };

    return (
        <div ref={wrapperRef} className="stock-search-wrapper">
            <div className="stock-search-input-container">
                <Search size={16} className="stock-search-icon" />
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search & Add..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    className="stock-search-input"
                />
            </div>

            {isOpen && query && (
                <div className="stock-search-dropdown">
                    {filteredStocks.length === 0 ? (
                        <div className="stock-search-no-results">No matches found</div>
                    ) : (
                        filteredStocks.map(stock => {
                            const isChecked = checkedSymbols.has(stock.symbol);
                            return (
                                <div
                                    key={`${stock.symbol}-${stock.source}`}
                                    onClick={() => handleSelect(stock.symbol)}
                                    className={`stock-search-item ${isChecked ? 'checked' : ''}`}
                                >
                                    <div className="stock-search-item-info">
                                        <div className="stock-search-symbol">{stock.symbol}</div>
                                        <div className="stock-search-source">{stock.source}</div>
                                    </div>
                                    {isChecked && <Check size={14} color="#4a9eff" />}
                                </div>
                            );
                        })
                    )}
                </div>
            )}
        </div>
    );
};

export default StockSearch;
