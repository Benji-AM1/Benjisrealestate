import { Link } from 'react-router-dom';
import { properties } from '../data/mockData';
import { PropertyCard } from '../components/PropertyCard';

export const HomePage = () => {
  const featured = properties.filter((p) => p.featured);

  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>Discover and rent quality homes across Ghana.</h1>
          <p>Search by location, price, and property type. Book visits in minutes.</p>
          <form className="search-grid">
            <input placeholder="Location" aria-label="location" />
            <select aria-label="price"><option>Price Range</option><option>0 - 500,000</option><option>500,000 - 1,000,000</option><option>1,000,000+</option></select>
            <select aria-label="type"><option>Property Type</option><option>Apartment</option><option>House</option><option>Villa</option></select>
            <button type="button">Search</button>
          </form>
          <div className="cta-row">
            <Link className="btn" to="/contact">Contact Agent</Link>
            <Link className="btn ghost" to="/listings">Schedule Visit</Link>
          </div>
        </div>
        <div className="slider" role="region" aria-label="Top properties slider">
          {featured.map((property) => (
            <article key={property.id} className="slide">
              <img src={property.images[0]} alt={property.title} />
              <div><h3>{property.title}</h3><p>GHS {property.price.toLocaleString()}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Featured Listings</h2>
        <div className="grid">{featured.map((property) => <PropertyCard key={property.id} property={property} />)}</div>
      </section>

      <section className="testimonials">
        <h2>Tenant Testimonials</h2>
        <div className="grid-two">
          <blockquote>“The mobile dashboard made maintenance requests effortless.” — Afia</blockquote>
          <blockquote>“Premium listing got my property rented in 6 days.” — Landlord Kwame</blockquote>
        </div>
        <form className="newsletter">
          <label htmlFor="newsletter">Newsletter Signup</label>
          <div><input id="newsletter" type="email" placeholder="Enter email" /><button type="button">Subscribe</button></div>
        </form>
      </section>
    </div>
  );
};
