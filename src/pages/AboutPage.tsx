export const AboutPage = () => (
  <div className="page">
    <h1>About Us</h1>
    <p>Benji's Real Estate helps landlords and tenants connect with trust, transparency, and speed.</p>
    <h2>Our Mission</h2>
    <p>Make home discovery and property management simple, digital, and mobile-first across Ghana.</p>
    <div className="team-grid">
      {['Ama', 'Yaw', 'Efua'].map((name) => (
        <article key={name} className="team-card">
          <img src={`https://ui-avatars.com/api/?name=${name}&background=2f855a&color=fff&size=220`} alt={name} />
          <h3>{name}</h3><p>Real Estate Specialist</p>
        </article>
      ))}
    </div>
    <a className="btn" href="/contact">Contact Our Team</a>
  </div>
);
