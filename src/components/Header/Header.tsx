import React, { useMemo } from 'react';
import { useStockStore } from '../../store/useStockStore';
import { Stock } from '../../types';
import { Menu, Moon, Sun } from 'lucide-react';
import StockSearch from '../StockSearch';
import './Header.css';

const Header: React.FC = () => {
    const {
        stocks,
        activeSources,
        toggleSource,
        selectAllSources,
        clearAllSources,
        columns,
        setColumns,
        toggleSidebar,
        checkedSymbols,
        filterStatus,
        setFilterStatus,
        invertCharts,
        toggleInvert,
        activeGroup,
        createGroup,
        deleteGroup,
        selectGroup,
        groups
    } = useStockStore();

    const [newGroupName, setNewGroupName] = React.useState('');

    // Calculate counts
    const counts = useMemo(() => {
        const visible = stocks.filter((s: Stock) => activeSources.has(s.source)).length;
        return {
            total: stocks.length,
            checked: checkedSymbols.size,
            visible: visible
        };
    }, [stocks, activeSources, checkedSymbols]);

    const sources = ['SNP500', 'DOW', 'NASDAQ100', 'RUSSELL2000', 'OTHER'];

    return (
        <div className="header-container">
            {/* Top Row: Info, Controls */}
            <div className="header-row-spaced">
                {/* Left: Menu & Count */}
                <div className="header-left">
                    <button onClick={toggleSidebar} className="header-title-btn">
                        <Menu size={24} />
                        <span className="font-bold">PnF Viewer</span>
                    </button>
                    <span className="header-counts">
                        {counts.visible} / {counts.total} <span className="header-counts-checked">({counts.checked} checked)</span>
                    </span>
                </div>

                {/* Center: Search */}
                <StockSearch />

                {/* Right: Controls */}
                <div className="header-controls">
                    {/* Columns */}
                    <div className="header-columns-wrapper">
                        {[1, 2, 3, 4, 5, 6].map(col => (
                            <button
                                key={col}
                                onClick={() => setColumns(col)}
                                className={`header-column-btn ${columns === col ? 'active' : ''}`}
                            >
                                {col}
                            </button>
                        ))}
                    </div>

                    {/* Filter Status */}
                    <div className="header-filters-wrapper">
                        {['all', 'checked', 'unchecked'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status as any)}
                                className={`header-filter-btn ${filterStatus === status ? 'active' : ''}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Middle Row: Groups Management */}
            <div className="header-group-row">
                <span className="header-group-label">GROUPS:</span>

                {/* Group Selector */}
                <select
                    value={activeGroup || ''}
                    onChange={(e) => selectGroup(e.target.value || null)}
                    className="header-select"
                    style={{ color: activeGroup ? '#4a9eff' : '#e0e0e0' }}
                >
                    <option value="">-- Select Group --</option>
                    {Object.keys(groups).map(g => (
                        <option key={g} value={g}>{g} ({groups[g].length})</option>
                    ))}
                </select>

                {/* Create New */}
                <div className="header-new-group-wrapper">
                    <input
                        type="text"
                        placeholder="New Group Name"
                        value={newGroupName}
                        onChange={(e) => setNewGroupName(e.target.value)}
                        className="header-input"
                        style={{ width: '120px' }}
                    />
                    <button
                        onClick={() => {
                            if (newGroupName.trim()) {
                                createGroup(newGroupName.trim());
                                setNewGroupName('');
                            }
                        }}
                        disabled={!newGroupName.trim()}
                        className="header-btn"
                        style={{ opacity: newGroupName.trim() ? 1 : 0.5 }}
                    >
                        + Add
                    </button>
                </div>

                {/* Active Group Actions */}
                {activeGroup && (
                    <button
                        onClick={() => {
                            if (confirm(`Delete group "${activeGroup}"?`)) {
                                deleteGroup(activeGroup);
                            }
                        }}
                        className="header-group-delete-btn"
                    >
                        Delete "{activeGroup}"
                    </button>
                )}
            </div>

            {/* Bottom Row: Source Filters & New Features */}
            <div className="header-row-spaced" style={{ gap: '10px' }}>
                <div className="header-source-group">
                    <span style={{ fontSize: '12px', color: '#666', marginRight: '5px' }}>Sources:</span>
                    {sources.map(source => (
                        <label
                            key={source}
                            className={`header-source-label ${activeSources.has(source) ? 'active' : ''}`}
                        >
                            <input
                                type="checkbox"
                                checked={activeSources.has(source)}
                                onChange={() => toggleSource(source)}
                                style={{ cursor: 'pointer' }}
                            />
                            <span style={{ fontWeight: 600 }}>{source}</span>
                        </label>
                    ))}
                    <div className="header-source-separator" />
                    <button onClick={selectAllSources} className="header-source-text-btn all">All</button>
                    <button onClick={clearAllSources} className="header-source-text-btn clear">Clear</button>
                </div>

                {/* Invert Toggle */}
                <button
                    onClick={toggleInvert}
                    className="header-toggle-btn"
                    style={{
                        backgroundColor: invertCharts ? '#f9ca24' : '#2a2a2a',
                        color: invertCharts ? '#000' : '#e0e0e0',
                    }}
                >
                    {invertCharts ? <Sun size={16} /> : <Moon size={16} />}
                    {invertCharts ? 'Normal Colors' : 'Invert Charts'}
                </button>
            </div>
        </div>
    );
};

export default Header;
