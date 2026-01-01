import React, { useState } from 'react';
import { useStockStore } from '../../store/useStockStore';
import { Stock } from '../../types';
import { MessageSquare, StickyNote, Plus, Minus, RefreshCw } from 'lucide-react';
import './ChartCard.css';

interface ChartCardProps {
    stock: Stock;
    index: number;
    priority?: boolean;
}

const ChartCard: React.FC<ChartCardProps> = ({ stock, index: _index, priority = false }) => {
    const {
        toggleSymbol,
        checkedSymbols,
        stockComments,
        setStockComment,
        invertCharts,
        activeGroup,
        addToGroup,
        removeFromGroup,
        groups
    } = useStockStore();

    const [isLoaded, setIsLoaded] = useState(false);
    const [showComment, setShowComment] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);

    const isChecked = checkedSymbols.has(stock.symbol);
    const comment = stockComments[stock.symbol] || '';

    // Mock Data Generator
    const stats = React.useMemo(() => {
        const risk = Math.floor(Math.random() * 100);
        const pe = (Math.random() * 50 + 5).toFixed(2);
        const yieldVal = (Math.random() * 8).toFixed(2);
        const beta = (Math.random() * 2).toFixed(2);
        const recs = ['BUY', 'STRONG BUY', 'HOLD', 'SELL', 'STRONG SELL'];
        const rec = recs[Math.floor(Math.random() * recs.length)];

        let riskColor = '#4ecdc4'; // Low risk
        if (risk > 40) riskColor = '#f9ca24'; // Med
        if (risk > 70) riskColor = '#ff6b6b'; // High

        let recColor = '#f9ca24';
        if (rec.includes('BUY')) recColor = '#4ecdc4';
        if (rec.includes('SELL')) recColor = '#ff6b6b';

        return { risk, pe, yieldVal, beta, rec, riskColor, recColor };
    }, [stock.symbol]);

    const getChartUrl = (symbol: string) => {
        const r = Math.floor(Math.random() * 10000);
        return `https://stockcharts.com/pnf/chart?c=${symbol},PWTA[PA][D][F!3!!]&pnf=y&r=${r}`;
    };

    const getYahooUrl = (symbol: string) => `https://finance.yahoo.com/quote/${symbol}/`;

    return (
        <div
            id={`chart-${stock.symbol}`}
            className={`chart-card ${isChecked ? 'checked' : ''} ${showComment ? 'has-comment-open' : ''} ${isFlipped ? 'flipped' : ''}`}
        >
            <div className="flip-card-inner">
                {/* === FRONT === */}
                <div className="card-front">
                    {/* Header */}
                    <div className={`card-header ${isChecked ? 'checked' : ''}`}>
                        <div className="card-header-left">
                            <span className="card-symbol">{stock.symbol}</span>
                            <span className={`source-badge ${stock.source.toLowerCase()}`}>
                                {stock.source}
                            </span>
                        </div>

                        <div className="card-header-actions">
                            <button
                                onClick={() => setIsFlipped(true)}
                                title="Flip Data"
                                className="action-btn"
                            >
                                <RefreshCw size={16} />
                            </button>

                            <button
                                onClick={() => setShowComment(!showComment)}
                                title="Add Note"
                                className={`action-btn ${comment ? 'has-comment' : 'no-comment'}`}
                            >
                                {comment ? <StickyNote size={16} /> : <MessageSquare size={16} />}
                            </button>

                            <a
                                href={getYahooUrl(stock.symbol)}
                                target="_blank"
                                rel="noreferrer"
                                className="yahoo-link"
                            >
                                Yahoo
                            </a>

                            <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => toggleSymbol(stock.symbol)}
                                className="card-checkbox"
                            />
                        </div>
                    </div>

                    {/* Comment Section */}
                    {showComment && (
                        <div className="comment-section">
                            <textarea
                                value={comment}
                                onChange={(e) => setStockComment(stock.symbol, e.target.value)}
                                placeholder="Add a note..."
                                className="comment-textarea"
                            />
                        </div>
                    )}

                    {/* Chart Image */}
                    <div className="chart-body">
                        {!isLoaded && (
                            <div className="chart-loading">Loading...</div>
                        )}
                        <img
                            src={getChartUrl(stock.symbol)}
                            alt={`${stock.symbol} PnF`}
                            loading={priority ? "eager" : "lazy"}
                            onLoad={() => setIsLoaded(true)}
                            className={`chart-img ${isLoaded ? 'loaded' : 'hidden'} ${invertCharts ? 'inverted' : ''}`}
                            style={{ display: isLoaded ? 'block' : 'none' }} // Helper for load state visual
                        />

                        {/* Group Overlay Action */}
                        {activeGroup && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const isInGroup = groups[activeGroup]?.includes(stock.symbol);
                                    if (isInGroup) {
                                        removeFromGroup(activeGroup, stock.symbol);
                                    } else {
                                        addToGroup(activeGroup, stock.symbol);
                                    }
                                }}
                                title={groups[activeGroup]?.includes(stock.symbol) ? "Remove from Group" : "Add to Group"}
                                className={`group-action-btn ${groups[activeGroup]?.includes(stock.symbol) ? 'in-group' : 'add-group'}`}
                            >
                                {groups[activeGroup]?.includes(stock.symbol) ? <Minus size={20} /> : <Plus size={20} />}
                            </button>
                        )}
                    </div>
                </div>

                {/* === BACK === */}
                <div className="card-back">
                    <div className="card-back-header">
                        <h3 className="card-back-title">{stock.symbol} Data</h3>
                        <button onClick={() => setIsFlipped(false)} className="action-btn" style={{ color: '#666' }}>
                            <RefreshCw size={16} />
                        </button>
                    </div>

                    <div className="card-back-content">
                        {/* RISK BAR */}
                        <div style={{ marginBottom: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                <span className="stat-label">RISK LEVEL</span>
                                <span className="stat-value" style={{ color: stats.riskColor }}>{stats.risk}/100</span>
                            </div>
                            <div className="risk-bar-container">
                                <div
                                    className="risk-bar-fill"
                                    style={{
                                        width: `${stats.risk}%`,
                                        backgroundColor: stats.riskColor,
                                        boxShadow: `0 0 10px ${stats.riskColor}`
                                    }}
                                />
                            </div>
                        </div>

                        {/* ANALYST RECOMMENDATION */}
                        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
                            <div className="stat-label" style={{ marginBottom: '8px' }}>ANALYST CONSENSUS</div>
                            <div
                                className="recom-badge"
                                style={{
                                    backgroundColor: stats.recColor,
                                    boxShadow: `0 0 15px ${stats.recColor}40`
                                }}
                            >
                                {stats.rec}
                            </div>
                        </div>

                        {/* KEY STATS */}
                        <div className="card-back-stats-grid">
                            <div className="stat-row">
                                <span className="stat-label">P/E Ratio</span>
                                <span className="stat-value">{stats.pe}</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Div Yield</span>
                                <span className="stat-value" style={{ color: '#4ecdc4' }}>{stats.yieldVal}%</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Beta</span>
                                <span className="stat-value">{stats.beta}</span>
                            </div>
                            <div className="stat-row">
                                <span className="stat-label">Last Close</span>
                                <span className="stat-value">${(Math.random() * 200 + 20).toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="card-disclaimer">
                            Data provided for demo purposes only.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ChartCard);
