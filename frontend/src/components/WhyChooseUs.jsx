
import { TicketCheck, ShieldCheck, CalendarDays, Headphones } from "lucide-react";

const benefits = [
  {
    icon: TicketCheck,
    title: "Easy Ticket Booking",
    description: "Find your favourite events and book tickets through a simple process.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Booking",
    description: "Get clear booking details and confirmation for your reservations.",
  },
  {
    icon: CalendarDays,
    title: "Events in One Place",
    description: "Explore different events, dates and categories from one platform.",
  },
  {
    icon: Headphones,
    title: "Helpful Support",
    description: "Get assistance when you need help with your event booking.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-heading">
        <span className="section-label">THE AYOJANA ADVANTAGE</span>
        <h2>Why Choose Ayojana?</h2>
        <p>Everything you need to discover and book memorable experiences.</p>
      </div>

      <div className="why-grid">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <article className="why-card" key={benefit.title}>
              <div className="why-icon">
                <Icon size={27} />
              </div>

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default WhyChooseUs;
