
import React from "react";
import TestimonialCard from "./TestimonialCard";

const data = [
  {
    title: "Efficient Collaborating",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet.",
    author: "Jane Cooper",
  },
  {
    title: "Intuitive Design",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet.",
    author: "John Doe",
  },
  {
    title: "Mindblowing Service",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Auctor neque sed imperdiet.",
    author: "Alice Smith",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <h2 className="section-title">Our Clients Speak</h2>
      <p className="section-sub">We have been working with clients around the world</p>

      {/* grid of cards that will be responsive via CSS */}
      <div className="cards-grid">
        {data.map((t, i) => (
          <TestimonialCard
            key={i}
            title={t.title}
            text={t.text}
            author={t.author}
          />
        ))}
      </div>

      {/* "Mobile" preview column on the right in the screenshot: show vertical stacked cards */}
      <div className="mobile-preview">
        <h3>Mobile</h3>
        <div className="mobile-cards">
          {data.map((t, i) => (
            <div className="mobile-card" key={i}>
              <strong>{t.title}</strong>
              <p>{t.text}</p>
              <small>{t.author}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
