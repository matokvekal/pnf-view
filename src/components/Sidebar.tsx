import React, { useState } from 'react';
import { useStockStore } from '../store/useStockStore';
import { X, Search } from 'lucide-react';
import './Sidebar.css';

const Sidebar: React.FC = () => {
    const {
        stocks,
        checkedSymbols,
        sidebarOpen,
        toggleSidebar
    } = useStockStore();

    const [searchTerm, setSearchTerm] = useState('');

    // Get selected stocks objects
    const selectedStocks = stocks
        .filter(s => checkedSymbols.has(s.symbol))
        .sort((a, b) => a.symbol.localeCompare(b.symbol));

    // Filter by sidebar search
    const displayedStocks = searchTerm
        ? selectedStocks.filter(s => s.symbol.toLowerCase().includes(searchTerm.toLowerCase()))
        : selectedStocks;

    const scrollToStock = (symbol: string) => {
        const element = document.getElementById(`chart-${symbol}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Enhance user experience with a temporary highlight
            element.style.boxShadow = '0 0 20px rgba(74, 158, 255, 0.8)';
            setTimeout(() => {
                element.style.boxShadow = '';
            }, 2000);

            // On mobile, maybe close sidebar? Optional.
            if (window.innerWidth < 768) {
                toggleSidebar();
            }
        }
    };

    return (
        <>
            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    onClick={toggleSidebar}
                    className="sidebar-overlay"
                />
            )}

            <div className={`sidebar-container ${sidebarOpen ? 'open' : 'closed'}`}>
                {/* Header */}
                <div className="sidebar-header">
                    <h2 className="sidebar-title">Selected Stocks</h2>
                    <button onClick={toggleSidebar} className="sidebar-close-btn">
                        <X size={24} />
                    </button>
                </div>

                {/* Search */}
                <div className="sidebar-search-section">
                    <div className="sidebar-search-wrapper">
                        <Search size={16} className="sidebar-search-icon" />
                        <input
                            type="text"
                            placeholder="Search selected..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="sidebar-search-input"
                        />
                    </div>
                </div>

                {/* Count */}
                <div className="sidebar-count">
                    {selectedStocks.length} stock{selectedStocks.length !== 1 ? 's' : ''} selected
                </div>

                {/* List */}
                <div className="sidebar-list">
                    {selectedStocks.length === 0 ? (
                        <div className="sidebar-empty-state">
                            No stocks selected. Check boxes on charts to add them here.
                        </div>
                    ) : displayedStocks.length === 0 ? (
                        <div className="sidebar-empty-state">
                            No matches found.
                        </div>
                    ) : (
                        displayedStocks.map(stock => (
                            <div
                                key={`${stock.symbol}-${stock.source}`}
                                onClick={() => scrollToStock(stock.symbol)}
                                className="sidebar-item"
                            >
                                <span className="sidebar-item-symbol">{stock.symbol}</span>
                                <span className="sidebar-item-source">{stock.source}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
};

export default Sidebar;
