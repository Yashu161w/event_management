import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css'; // We will create this file for home-specific styles

const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('http://localhost:5001/bookings');
        setEvents(res.data.data);
      } catch (err) {
        console.error("Failed to fetch events for Home page:", err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="home-container">
      <header className="hero-section">
        <div className="hero-content">
          <h1>Find and Book Your Next Event</h1>
          <p>
            Discover the best events in town and book your tickets with ease.
          </p>
          <Link to="/booking-list" className="btn btn-primary">Browse Events</Link>
        </div>
      </header>

      <section className="featured-events">
        <h2>Featured Events</h2>
        <div className="event-list">
          {events.map((event) => (
            <div className="event-card" key={event._id}>
              <Link to={`/event/${event._id}`}>
                                <h3>{event.name}</h3>
                <p>{new Date(event.dates).toLocaleDateString()}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
