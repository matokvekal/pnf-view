import { useEffect } from 'react';
import Papa from 'papaparse';
import { useStockStore } from '../store/useStockStore';
import { Stock } from '../types';

export const useLoadStocks = () => {
    const setStocks = useStockStore((state) => state.setStocks);
    const setLoading = useStockStore((state) => state.setLoading);

    useEffect(() => {
        const fetchStocks = async () => {
            setLoading(true);
            try {
                const response = await fetch('/data/combined_stocks.csv');
                const csvText = await response.text();

                Papa.parse(csvText, {
                    header: true,
                    skipEmptyLines: true,
                    worker: true, // Offload to web worker
                    complete: (results) => {
                        const parsedStocks = results.data as Stock[];
                        // Robust validation
                        const validStocks = parsedStocks.filter(s =>
                            s.symbol &&
                            s.source &&
                            s.symbol !== 'NULL' &&
                            s.symbol !== 'null' &&
                            s.symbol.trim() !== ''
                        );

                        // Deduplicate by symbol + source
                        const uniqueStocksMap = new Map();
                        validStocks.forEach(stock => {
                            const key = `${stock.symbol}-${stock.source}`;
                            if (!uniqueStocksMap.has(key)) {
                                uniqueStocksMap.set(key, stock);
                            }
                        });

                        setStocks(Array.from(uniqueStocksMap.values()));
                    },
                    error: (error: any) => {
                        console.error('Error parsing CSV:', error);
                        setLoading(false);
                    }
                });
            } catch (error) {
                console.error('Error fetching CSV:', error);
                setLoading(false);
            }
        };

        fetchStocks();
    }, [setStocks, setLoading]);
};
