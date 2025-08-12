
import React from "react";

/*
  single testimonial card
  props:
    - title: short title like "Efficient Collaborating"
    - text: small paragraph
    - author: author name
    - avatar: optional avatar url (we'll use initials)
*/
export default function TestimonialCard({ title, text, author }) {
  return (
    <article className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{text}</p>

      <div className="card-footer">
        {/* circular avatar with initial */}
        <div className="avatar">{author?.[0] ?? "A"}</div>
        <div className="author">
          <div className="author-name">{author}</div>
          <div className="author-role">CEO at ABC Corporation</div>
        </div>
      </div>
    </article>
  );
}
