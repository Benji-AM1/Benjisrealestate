import { useMemo, useState } from 'react';
import { properties } from '../data/mockData';
import { PropertyCard } from '../components/PropertyCard';

export const ListingsPage = () => {
  const [type, setType] = useState('all');
  const [location, setLocation] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(2000000);

  const filtered = useMemo(() => properties.filter((p) => (type === 'all' || p.type === type) && p.location.toLowerCase().includes(location.toLowerCase()) && p.price <= maxPrice), [type, location, maxPrice]);

  return (
    <div className="page">
      <h1>Property Listings</h1>
      <div className="filters">
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All Types</option><option>Apartment</option><option>House</option><option>Villa</option><option>Office</option>
        </select>
        <input placeholder="Filter by location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <label>Max GHS {maxPrice.toLocaleString()}<input type="range" min={100000} max={2000000} step={50000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} /></label>
      </div>
      <div className="grid">{filtered.map((property) => <PropertyCard key={property.id} property={property} />)}</div>
    </div>
  );
};
