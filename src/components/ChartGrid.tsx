import React, { useMemo } from 'react';
import { useStockStore } from '../store/useStockStore';
import ChartCard from './ChartCard/ChartCard';
import * as ReactWindow from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';

// @ts-ignore: react-window type definition mismatch workaround
const Grid = (ReactWindow as any).FixedSizeGrid || ReactWindow.FixedSizeGrid;

const GUTTER_SIZE = 20;

const ChartGrid: React.FC = () => {
    const {
        stocks,
        activeSources,
        filterStatus,
        checkedSymbols,
        columns,
        viewMode,
        activeGroup,
        groups
    } = useStockStore();

    // Filter stocks
    const filteredStocks = useMemo(() => {
        // 1. Group View Mode
        if (viewMode === 'group' && activeGroup && groups[activeGroup]) {
            const groupSymbols = new Set(groups[activeGroup]);
            return stocks.filter(s => groupSymbols.has(s.symbol));
        }

        // 2. Standard Source View Mode
        return stocks.filter(stock => {
            // Source Filter
            if (!activeSources.has(stock.source)) return false;

            // Checked/Unchecked Filter
            if (filterStatus === 'checked' && !checkedSymbols.has(stock.symbol)) return false;
            if (filterStatus === 'unchecked' && checkedSymbols.has(stock.symbol)) return false;

            return true;
        });
    }, [stocks, activeSources, filterStatus, checkedSymbols, viewMode, activeGroup, groups]);

    const GridCell = ({ columnIndex, rowIndex, style }: any) => {
        const index = rowIndex * columns + columnIndex;
        const stock = filteredStocks[index];

        if (!stock) return null;

        // Adjust style for gutter
        const adjustedStyle = {
            ...style,
            left: style.left + GUTTER_SIZE,
            top: style.top + GUTTER_SIZE,
            width: style.width - GUTTER_SIZE,
            height: style.height - GUTTER_SIZE
        };

        return (
            <div style={adjustedStyle}>
                <ChartCard
                    key={`${stock.symbol}-${stock.source}-${index}`}
                    stock={stock}
                    index={index}
                    priority={false} // Virtualization handles loading/unloading
                />
            </div>
        );
    };

    if (filteredStocks.length === 0) {
        return <div className="flex-center" style={{ height: '50vh', color: '#666' }}>No stocks found matching filters.</div>;
    }

    return (
        <div style={{ flex: 1, height: '100%', width: '100%' }}>
            {/* @ts-ignore: Render prop type mismatch workaround */}
            <AutoSizer>
                {({ height, width }: any) => {
                    const columnWidth = (width - GUTTER_SIZE) / columns;
                    const rowCount = Math.ceil(filteredStocks.length / columns);
                    const CARD_HEIGHT = 520; // Estimated height + margin (500px + 20px)

                    return (
                        <Grid
                            columnCount={columns}
                            columnWidth={columnWidth}
                            height={height}
                            rowCount={rowCount}
                            rowHeight={CARD_HEIGHT}
                            width={width}
                            style={{ overflowX: 'hidden' }}
                        >
                            {GridCell}
                        </Grid>
                    );
                }}
            </AutoSizer>
        </div>
    );
};

export default ChartGrid;
