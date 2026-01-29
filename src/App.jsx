import { useState, useMemo } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import DealsTable from './components/DealsTable';
import DealDetail from './components/DealDetail';
import NewDealModal from './components/NewDealModal';
import CompAssistant from './components/CompAssistant';
import { mockDeals, getSpread } from './data/mockDeals';

// Simple localStorage hook
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

export default function App() {
  // State
  const [deals, setDeals] = useLocalStorage('willie-deals', mockDeals);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [showNewDealModal, setShowNewDealModal] = useState(false);
  const [showCompAssistant, setShowCompAssistant] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Filter and sort deals
  const filteredDeals = useMemo(() => {
    let result = [...deals];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        deal =>
          deal.address.toLowerCase().includes(query) ||
          deal.city.toLowerCase().includes(query) ||
          deal.wholesaler.name.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(deal => deal.status === statusFilter);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.submittedDate) - new Date(a.submittedDate);
        case 'oldest':
          return new Date(a.submittedDate) - new Date(b.submittedDate);
        case 'spread-high': {
          const spreadA = getSpread(a) || 0;
          const spreadB = getSpread(b) || 0;
          return spreadB - spreadA;
        }
        case 'spread-low': {
          const spreadA = getSpread(a) || Infinity;
          const spreadB = getSpread(b) || Infinity;
          return spreadA - spreadB;
        }
        case 'price-high':
          return (b.contractPrice || 0) - (a.contractPrice || 0);
        case 'price-low':
          return (a.contractPrice || 0) - (b.contractPrice || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [deals, searchQuery, statusFilter, sortBy]);

  // Handlers
  const handleAddDeal = (newDeal) => {
    setDeals(prev => [newDeal, ...prev]);
  };

  const handleUpdateNotes = (dealId, notes) => {
    setDeals(prev =>
      prev.map(deal =>
        deal.id === dealId ? { ...deal, notes } : deal
      )
    );
    // Also update selectedDeal if it's the one being edited
    if (selectedDeal?.id === dealId) {
      setSelectedDeal(prev => ({ ...prev, notes }));
    }
  };

  const handleSelectDeal = (deal) => {
    // Get the latest version from state
    const latestDeal = deals.find(d => d.id === deal.id);
    setSelectedDeal(latestDeal || deal);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] noise-overlay">
      <Header
        onOpenCompAssistant={() => setShowCompAssistant(true)}
        onOpenNewDeal={() => setShowNewDealModal(true)}
      />

      <StatsBar deals={deals} />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-[var(--color-bg-card)] rounded-xl border border-[var(--color-border)] overflow-hidden">
          <DealsTable
            deals={filteredDeals}
            onSelectDeal={handleSelectDeal}
          />
        </div>

        {/* Results count */}
        <p className="text-sm text-[var(--color-text-muted)] mt-4 text-center">
          Showing {filteredDeals.length} of {deals.length} deals
        </p>
      </main>

      {/* Deal Detail Panel */}
      {selectedDeal && (
        <DealDetail
          deal={selectedDeal}
          onClose={() => setSelectedDeal(null)}
          onUpdateNotes={handleUpdateNotes}
        />
      )}

      {/* New Deal Modal */}
      {showNewDealModal && (
        <NewDealModal
          onClose={() => setShowNewDealModal(false)}
          onSubmit={handleAddDeal}
        />
      )}

      {/* AI Comp Assistant */}
      {showCompAssistant && (
        <CompAssistant onClose={() => setShowCompAssistant(false)} />
      )}
    </div>
  );
}
