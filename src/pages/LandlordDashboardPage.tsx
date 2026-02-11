import { FormEvent, useState } from 'react';
import { paymentHistory, properties as initialProperties } from '../data/mockData';
import { Property } from '../types';

export const LandlordDashboardPage = () => {
  const [listings, setListings] = useState<Property[]>(initialProperties);
  const [paidTier, setPaidTier] = useState<'standard' | 'premium' | null>(null);

  const submitPayment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setPaidTier(String(data.get('tier')) as 'standard' | 'premium');
  };

  const createListing = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!paidTier) return;
    const data = new FormData(e.currentTarget);
    const title = String(data.get('title'));
    const location = String(data.get('location'));
    const price = Number(data.get('price'));
    setListings((prev) => [{ ...initialProperties[0], id: `new-${Date.now()}`, title, location, price, tier: paidTier, images: initialProperties[0].images.slice(0, paidTier === 'premium' ? 12 : 6), featured: paidTier === 'premium' }, ...prev]);
    e.currentTarget.reset();
  };

  const removeListing = (id: string) => setListings((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className="page">
      <h1>Landlord Dashboard</h1>
      <p>Manage listings, payments, and tenant feedback.</p>
      <section className="dashboard-grid">
        <form className="panel" onSubmit={submitPayment}>
          <h3>1) Pay Subscription Before Upload</h3>
          <select name="tier" required>
            <option value="">Listing Type</option>
            <option value="standard">Standard — 5 GHS/month (up to 6 images)</option>
            <option value="premium">Premium — 10 GHS/month (up to 12 images + featured badge)</option>
          </select>
          <select name="method" required><option value="">Payment Method</option><option>Mobile Money</option><option>Card</option></select>
          <button type="submit">Confirm Payment</button>
        </form>

        <form className="panel" onSubmit={createListing}>
          <h3>2) Add Listing</h3>
          <input name="title" placeholder="Property title" required />
          <input name="location" placeholder="Location" required />
          <input name="price" type="number" placeholder="Price in GHS" required />
          <button type="submit" disabled={!paidTier}>{paidTier ? `Upload ${paidTier} Listing` : 'Pay to Enable Upload'}</button>
        </form>
      </section>

      <section>
        <h3>My Listings</h3>
        <div className="grid">{listings.map((item) => <article className="panel" key={item.id}><h4>{item.title}</h4><p>{item.location}</p><p>GHS {item.price.toLocaleString()}</p><p>Tier: {item.tier}</p><p>Tenant rating: ⭐ {item.landlordRating}</p><button onClick={() => removeListing(item.id)} className="ghost">Remove</button></article>)}</div>
      </section>

      <section>
        <h3>Subscription & Payment History</h3>
        <div className="grid-two">{paymentHistory.map((item) => <div key={item.id} className="panel"><p>{item.month}</p><p>{item.tier.toUpperCase()} · GHS {item.amount}</p><p>{item.method} · {item.status}</p></div>)}</div>
      </section>
    </div>
  );
};
