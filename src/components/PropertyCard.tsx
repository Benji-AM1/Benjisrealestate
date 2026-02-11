import { Link } from 'react-router-dom';
import { Property } from '../types';

export const PropertyCard = ({ property }: { property: Property }) => (
  <article className="property-card">
    <div className="image-wrap">
      <img src={property.images[0]} alt={property.title} loading="lazy" />
      {property.tier === 'premium' && <span className="badge">Premium</span>}
    </div>
    <div className="card-content">
      <h3>{property.title}</h3>
      <p>{property.location}</p>
      <p className="price">GHS {property.price.toLocaleString()}</p>
      <p>{property.shortDescription}</p>
      <p>⭐ {property.landlordRating} ({property.landlordComments.length} reviews)</p>
      <Link to={`/property/${property.id}`} className="btn">View Details</Link>
    </div>
  </article>
);
