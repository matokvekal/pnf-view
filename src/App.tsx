
import { useLoadStocks } from './hooks/useLoadStocks';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar';
import ChartGrid from './components/ChartGrid';
import { useStockStore } from './store/useStockStore';

function App() {
    useLoadStocks();
    const isLoading = useStockStore(state => state.isLoading);

    return (
        <div className="app">
            <Header />
            <Sidebar />
            <main className="app-main">
                {isLoading ? (
                    <div className="app-loader">
                        <div className="app-loader-text">Loading stocks...</div>
                    </div>
                ) : (
                    <ChartGrid />
                )}
            </main>

            {/* Scroll to Top */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="scroll-to-top-btn"
                title="Scroll to Top"
            >
                ↑
            </button>
        </div>
    );
}

export default App;
