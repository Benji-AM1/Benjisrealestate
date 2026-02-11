import { FormEvent, useState } from 'react';
import { maintenanceRequests, properties } from '../data/mockData';

export const TenantDashboardPage = () => {
  const [requests, setRequests] = useState(maintenanceRequests);

  const submitRequest = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setRequests((prev) => [{ id: `m-${Date.now()}`, property: String(data.get('property')), issue: String(data.get('issue')), status: 'Submitted' }, ...prev]);
    e.currentTarget.reset();
  };

  return (
    <div className="page">
      <h1>Tenant Dashboard</h1>
      <p>Track rented homes, submit maintenance requests, and keep profile updated.</p>
      <section className="grid-two">
        <div className="panel">
          <h3>Rented Properties</h3>
          {properties.slice(0, 2).map((property) => <p key={property.id}>{property.title} — {property.location}</p>)}
        </div>
        <form className="panel" onSubmit={submitRequest}>
          <h3>Maintenance Request</h3>
          <select name="property" required>{properties.map((property) => <option key={property.id}>{property.title}</option>)}</select>
          <textarea name="issue" placeholder="Describe issue" required />
          <button type="submit">Submit Request</button>
        </form>
      </section>
      <section>
        <h3>Request History</h3>
        <div className="grid-two">{requests.map((request) => <div key={request.id} className="panel"><p>{request.property}</p><p>{request.issue}</p><strong>{request.status}</strong></div>)}</div>
      </section>
      <section className="panel">
        <h3>Profile</h3>
        <div className="grid-two"><input placeholder="Full name" defaultValue="Tenant Demo" /><input placeholder="Phone" defaultValue="+233 20 000 0000" /></div>
        <button type="button">Update Profile</button>
      </section>
    </div>
  );
};
