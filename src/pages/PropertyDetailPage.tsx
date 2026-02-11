import { FormEvent, useState } from 'react';
import { useParams } from 'react-router-dom';
import { properties } from '../data/mockData';

export const PropertyDetailPage = () => {
  const { id } = useParams();
  const property = properties.find((item) => item.id === id) ?? properties[0];
  const maxImages = property.tier === 'premium' ? 12 : 6;
  const [comments, setComments] = useState(property.landlordComments);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setComments((prev) => [{ id: `c-${Date.now()}`, tenantName: String(form.get('name')), rating: Number(form.get('rating')), message: String(form.get('message')), createdAt: new Date().toISOString().slice(0, 10) }, ...prev]);
    e.currentTarget.reset();
  };

  return (
    <div className="page">
      <h1>{property.title}</h1>
      <div className="swipe-gallery">
        {property.images.slice(0, maxImages).map((image, idx) => <img key={image + idx} src={image} alt={`${property.title} ${idx + 1}`} />)}
      </div>
      <p>{property.description}</p>
      <p className="price">GHS {property.price.toLocaleString()} · {property.type}</p>
      <h3>Amenities</h3>
      <ul className="amenities">{property.amenities.map((item) => <li key={item}>{item}</li>)}</ul>

      <section className="grid-two">
        <div>
          <h3>Location Map</h3>
          <iframe title="map" src="https://www.google.com/maps?q=Accra&output=embed" loading="lazy" />
        </div>
        <div>
          <h3>Agent Info</h3>
          <p>{property.agent.name}</p><p>{property.agent.phone}</p><p>{property.agent.email}</p>
          <form className="contact-form">
            <h4>Contact Agent / Schedule Visit</h4>
            <input placeholder="Full Name" /><input placeholder="Phone" /><textarea placeholder="Preferred date and message" />
            <button type="button">Send Request</button>
          </form>
        </div>
      </section>

      <section>
        <h3>Tenant Ratings & Comments</h3>
        <form className="review-form" onSubmit={onSubmit}>
          <input name="name" placeholder="Your name" required />
          <select name="rating" required><option value="">Rating</option>{[1,2,3,4,5].map((r) => <option key={r}>{r}</option>)}</select>
          <textarea name="message" placeholder="Share your experience" required />
          <button type="submit">Submit Review</button>
        </form>
        {comments.map((comment) => <article className="comment" key={comment.id}><strong>{comment.tenantName}</strong> · ⭐ {comment.rating}<p>{comment.message}</p></article>)}
      </section>
    </div>
  );
};
