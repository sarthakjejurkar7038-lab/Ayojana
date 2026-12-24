
const events = [
  {
    id: 1,
    title: "Live Music Festival",
    category: "Music",
    date: "15 January 2027",
    location: "Pune, Maharashtra",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700",
  },
  {
    id: 2,
    title: "Technology Summit 2027",
    category: "Technology",
    date: "22 January 2027",
    location: "Mumbai, Maharashtra",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700",
  },
  {
    id: 3,
    title: "Business Networking Meet",
    category: "Business",
    date: "28 January 2027",
    location: "Pune, Maharashtra",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700",
  },
];

function FeaturedEvents() {
  return (
    <section className="featured-section">
      <div className="featured-heading">
        <div>
          <span className="section-label">DON'T MISS OUT</span>
          <h2>Featured Events</h2>
          <p>Discover experiences worth being part of.</p>
        </div>

        <a href="/events">Explore All Events →</a>
      </div>

      <div className="featured-grid">
        {events.map((event) => (
          <article className="event-card" key={event.id}>
            <div className="event-image">
              <img src={event.image} alt={event.title} />
              <span className="event-category">{event.category}</span>
            </div>

            <div className="event-details">
              <h3>{event.title}</h3>

              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>

              <div className="event-card-bottom">
                <div>
                  <span>Starting from</span>
                  <strong>{event.price}</strong>
                </div>

                <a href="/events">View Event</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedEvents;
