
const categories = [
  {
    name: "Music & Concerts",
    count: "Live performances",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600",
  },
  {
    name: "Technology",
    count: "Tech events & meetups",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600",
  },
  {
    name: "Business",
    count: "Networking & conferences",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600",
  },
  {
    name: "Education",
    count: "Workshops & seminars",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600",
  },
  {
    name: "Sports",
    count: "Games & tournaments",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600",
  },
  {
    name: "Festivals",
    count: "Culture & celebrations",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600",
  },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <div>
          <span className="section-label">EXPLORE BY INTEREST</span>
          <h2>Find Events You'll Love</h2>
          <p>Explore experiences across different categories.</p>
        </div>
        <a href="/events">View All Events →</a>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <article className="category-card" key={category.name}>
            <img src={category.image} alt={category.name} />
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <p>{category.count}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;
