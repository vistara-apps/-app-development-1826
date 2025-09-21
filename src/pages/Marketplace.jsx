import { useState } from 'react';
import { Search, Filter, DollarSign } from 'lucide-react';
import { useStore } from '../data/store';
import MarketplaceItem from '../components/MarketplaceItem';
import Frame from '../components/Frame';
import PaymentModal from '../components/PaymentModal';

export default function Marketplace() {
  const { marketplaceListings, users } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);

  // Get all unique types
  const allTypes = [...new Set(marketplaceListings.map(l => l.type))];

  // Filter listings
  const filteredListings = marketplaceListings.filter(listing => {
    const matchesSearch = listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = !selectedType || listing.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleContact = (listing) => {
    setSelectedListing(listing);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    alert('Contact information unlocked! You can now message this creator directly.');
  };

  const typeColors = {
    developer: 'bg-blue-100 text-blue-700',
    designer: 'bg-purple-100 text-purple-700',
    mentor: 'bg-green-100 text-green-700',
    tool: 'bg-orange-100 text-orange-700'
  };

  return (
    <div className="p-lg space-y-xl max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-lg">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-md">Resource Marketplace</h1>
          <p className="text-gray-600">
            Find talented developers, designers, mentors, and essential tools for your projects
          </p>
        </div>
        <div className="flex items-center gap-md text-sm text-gray-600">
          <DollarSign className="w-4 h-4" />
          <span>Micro-transactions from $0.01</span>
        </div>
      </div>

      {/* Search and Filters */}
      <Frame className="p-lg">
        <div className="flex flex-col md:flex-row gap-lg">
          <div className="flex-1 relative">
            <Search className="absolute left-md top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by skills, description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-md py-md border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex flex-wrap gap-sm">
            <button
              onClick={() => setSelectedType('')}
              className={`px-md py-sm text-sm rounded-md transition-colors ${
                !selectedType ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {allTypes.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type === selectedType ? '' : type)}
                className={`px-md py-sm text-sm rounded-md transition-colors capitalize ${
                  selectedType === type ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}s
              </button>
            ))}
          </div>
        </div>
      </Frame>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
        {allTypes.map(type => {
          const count = marketplaceListings.filter(l => l.type === type).length;
          return (
            <Frame key={type} className="p-lg text-center">
              <div className="text-xl font-bold mb-sm">{count}</div>
              <div className={`text-sm px-sm py-1 rounded-sm capitalize ${typeColors[type] || 'bg-gray-100 text-gray-700'}`}>
                {type}s Available
              </div>
            </Frame>
          );
        })}
      </div>

      {/* Listings */}
      <div>
        <div className="flex items-center gap-md mb-lg">
          <h2 className="text-xl font-semibold">
            {selectedType ? `${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}s` : 'All Resources'}
          </h2>
          <span className="px-sm py-1 bg-primary/20 text-primary text-xs rounded-sm">
            {filteredListings.length} available
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {filteredListings.map(listing => (
            <MarketplaceItem
              key={listing.listingId}
              listing={listing}
              user={users.find(u => u.userId === listing.userId)}
              onContact={handleContact}
            />
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredListings.length === 0 && (
        <Frame className="p-xl text-center">
          <Filter className="w-12 h-12 mx-auto mb-md text-gray-400" />
          <h3 className="text-lg font-medium mb-md">No resources found</h3>
          <p className="text-gray-600 mb-lg">
            Try adjusting your search terms or filters
          </p>
        </Frame>
      )}

      <PaymentModal
        listing={selectedListing}
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}