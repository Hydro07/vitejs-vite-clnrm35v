import { lazy, Suspense } from "react";
import { Routes, Route, Link } from "react-router";

import {
  destinations,
  packages,
  hotels,
  guides,
  transports,
} from "./data";

import "./App.css";

/* =========================
   LAZY LOADED PAGES
========================= */

const DestinationsPage = lazy(
  () => import("./pages/DestinationsPage")
);

const PackagesPage = lazy(
  () => import("./pages/PackagesPage")
);

const HotelsPage = lazy(
  () => import("./pages/HotelsPage")
);

const GuidesPage = lazy(
  () => import("./pages/GuidesPage")
);

const AdminLogin = lazy(
  () => import("./admin/AdminLogin")
);

const AdminDashboard = lazy(
  () => import("./admin/AdminDashboard")
);

const ContentHelper = lazy(
  () => import("./admin/ContentHelper")
);

/* =========================
   REUSABLE TITLE
========================= */

type SectionTitleProps = {
  smallTitle: string;
  title: string;
  description: string;
};

function SectionTitle({
  smallTitle,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="sectionTitle">
      <span>{smallTitle}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

/* =========================
   HOME PAGE
========================= */

function HomePage() {
  /*
    Only show featured content on homepage.
    Full lists are available through Show More pages.
  */

  const featuredDestinations = destinations.slice(0, 4);
  const featuredPackages = packages.slice(0, 4);
  const featuredHotels = hotels.slice(0, 4);
  const featuredGuides = guides.slice(0, 4);

  const handleBooking = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    alert(
      "Thank you! Your booking request has been received."
    );
  };

  const handleContact = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    alert(
      "Thank you! Your message has been received."
    );
  };

  return (
    <>
      {/* =========================
          NAVIGATION
      ========================= */}

      <nav className="navbar">
        <a href="#home" className="logo">
          🇳🇵 Nepal Tourism
        </a>

        <div className="navLinks">
          <a href="#home">Home</a>

          <a href="#destinations">
            Destinations
          </a>

          <a href="#packages">
            Packages
          </a>

          <a href="#hotels">
            Hotels
          </a>

          <a href="#transport">
            Transport
          </a>

          <a href="#guides">
            Guides
          </a>

          <a href="#contact">
            Contact
          </a>

          <Link
            to="/admin/login"
            className="adminLink"
          >
            Admin
          </Link>

          <a
            href="#booking"
            className="bookBtn"
          >
            Book Now
          </a>
        </div>
      </nav>

      {/* =========================
          HERO
      ========================= */}

      <main>
        <section
          className="hero"
          id="home"
        >
          <div className="heroContent">
            <span className="heroSmall">
              WELCOME TO NEPAL
            </span>

            <h1>
              Discover Nepal
            </h1>

            <p>
              Explore breathtaking mountains,
              ancient culture, wildlife and
              unforgettable adventures.
            </p>

            <a
              href="#packages"
              className="exploreBtn"
            >
              Explore Packages
            </a>
          </div>
        </section>

        {/* =========================
            DESTINATIONS
        ========================= */}

        <section
          className="destinations"
          id="destinations"
        >
          <SectionTitle
            smallTitle="EXPLORE NEPAL"
            title="Popular Destinations"
            description="Discover some of Nepal's most beautiful and unforgettable places."
          />

          <div className="horizontalScroll">
            {featuredDestinations.map(
              (destination) => (
                <article
                  className="destinationCard"
                  key={destination.id}
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="cardContent">
                    <h3>
                      {destination.name}
                    </h3>

                    <p>
                      {destination.description}
                    </p>

                    <a href="#packages">
                      Explore →
                    </a>
                  </div>
                </article>
              )
            )}
          </div>

          <div className="showMoreArea">
            <Link
              to="/destinations"
              className="showMoreBtn"
            >
              Show More Destinations →
            </Link>
          </div>
        </section>

        {/* =========================
            PACKAGES
        ========================= */}

        <section
          className="packages"
          id="packages"
        >
          <SectionTitle
            smallTitle="BEST EXPERIENCES"
            title="Popular Tour Packages"
            description="Choose from some of our most popular Nepal travel experiences."
          />

          <div className="horizontalScroll">
            {featuredPackages.map(
              (tour) => (
                <article
                  className="packageCard"
                  key={tour.id}
                >
                  <div className="packageImage">
                    <img
                      src={tour.image}
                      alt={tour.name}
                      loading="lazy"
                      decoding="async"
                    />

                    <span className="packageTag">
                      {tour.tag}
                    </span>
                  </div>

                  <div className="packageContent">
                    <h3>{tour.name}</h3>

                    <p>
                      📍 {tour.location}
                    </p>

                    <p>
                      ⏱️ {tour.duration}
                    </p>

                    <p className="description">
                      {tour.description}
                    </p>

                    <div className="packageBottom">
                      <div>
                        <small>
                          From
                        </small>

                        <h4>
                          {tour.price}
                        </h4>
                      </div>

                      <a
                        href="#booking"
                        className="redBtn"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>

          <div className="showMoreArea">
            <Link
              to="/packages"
              className="showMoreBtn"
            >
              Show More Packages →
            </Link>
          </div>
        </section>

        {/* =========================
            HOTELS
        ========================= */}

        <section
          className="hotels"
          id="hotels"
        >
          <SectionTitle
            smallTitle="STAY IN NEPAL"
            title="Hotels & Accommodation"
            description="Comfortable places to stay throughout your Nepal journey."
          />

          <div className="horizontalScroll">
            {featuredHotels.map(
              (hotel) => (
                <article
                  className="simpleCard"
                  key={hotel.id}
                >
                  <div className="bigIcon">
                    {hotel.icon}
                  </div>

                  <h3>
                    {hotel.name}
                  </h3>

                  <p>
                    📍 {hotel.location}
                  </p>

                  <p>
                    ⭐ {hotel.rating}
                  </p>

                  <h4>
                    From {hotel.price}
                  </h4>

                  <a
                    href="#booking"
                    className="smallBookBtn"
                  >
                    Book Hotel
                  </a>
                </article>
              )
            )}
          </div>

          <div className="showMoreArea">
            <Link
              to="/hotels"
              className="showMoreBtn"
            >
              Show More Hotels →
            </Link>
          </div>
        </section>

        {/* =========================
            TRANSPORT
        ========================= */}

        <section
          className="transport"
          id="transport"
        >
          <SectionTitle
            smallTitle="TRAVEL AROUND NEPAL"
            title="Transport Options"
            description="Reliable transport options for travelling throughout Nepal."
          />

          <div className="fourGrid">
            {transports.map(
              (transport) => (
                <article
                  className="simpleCard"
                  key={transport.id}
                >
                  <div className="bigIcon">
                    {transport.icon}
                  </div>

                  <h3>
                    {transport.name}
                  </h3>

                  <p>
                    {transport.description}
                  </p>

                  <h4>
                    From {transport.price}
                  </h4>
                </article>
              )
            )}
          </div>
        </section>

        {/* =========================
            GUIDES
        ========================= */}

        <section
          className="guides"
          id="guides"
        >
          <SectionTitle
            smallTitle="LOCAL EXPERTS"
            title="Meet Our Guides"
            description="Explore Nepal with experienced and knowledgeable local guides."
          />

          <div className="horizontalScroll">
            {featuredGuides.map(
              (guide) => (
                <article
                  className="simpleCard"
                  key={guide.id}
                >
                  <div className="bigIcon">
                    {guide.icon}
                  </div>

                  <h3>
                    {guide.name}
                  </h3>

                  <p className="highlight">
                    {guide.role}
                  </p>

                  <p>
                    ⭐ {guide.rating}
                  </p>

                  <p>
                    {guide.experience}
                  </p>

                  <a
                    href="#booking"
                    className="smallBookBtn"
                  >
                    Select Guide
                  </a>
                </article>
              )
            )}
          </div>

          <div className="showMoreArea">
            <Link
              to="/guides"
              className="showMoreBtn"
            >
              Show More Guides →
            </Link>
          </div>
        </section>

        {/* =========================
            WHY CHOOSE US
        ========================= */}

        <section className="whyUs">
          <SectionTitle
            smallTitle="WHY CHOOSE US"
            title="Travel With Confidence"
            description="Everything you need for a safe and memorable Nepal experience."
          />

          <div className="fourGrid">
            <article className="simpleCard">
              <div className="bigIcon">
                🗺️
              </div>

              <h3>
                Local Experts
              </h3>

              <p>
                Travel with people who
                know Nepal.
              </p>
            </article>

            <article className="simpleCard">
              <div className="bigIcon">
                💰
              </div>

              <h3>
                Best Value
              </h3>

              <p>
                Quality experiences at
                competitive prices.
              </p>
            </article>

            <article className="simpleCard">
              <div className="bigIcon">
                🛡️
              </div>

              <h3>
                Safe Travel
              </h3>

              <p>
                Reliable and carefully
                organised services.
              </p>
            </article>

            <article className="simpleCard">
              <div className="bigIcon">
                🎧
              </div>

              <h3>
                Customer Support
              </h3>

              <p>
                Support throughout your
                Nepal journey.
              </p>
            </article>
          </div>
        </section>

        {/* =========================
            BOOKING
        ========================= */}

        <section
          className="booking"
          id="booking"
        >
          <SectionTitle
            smallTitle="PLAN YOUR TRIP"
            title="Book Your Nepal Experience"
            description="Complete the form and tell us how you would like to explore Nepal."
          />

          <form
            className="bookingForm"
            onSubmit={handleBooking}
          >
            <div className="formRow">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                autoComplete="name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                autoComplete="email"
                required
              />
            </div>

            <div className="formRow">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                autoComplete="tel"
                required
              />

              <input
                type="date"
                name="travelDate"
                required
              />
            </div>

            <div className="formRow">
              <select
                name="package"
                defaultValue=""
                required
              >
                <option
                  value=""
                  disabled
                >
                  Select Tour Package
                </option>

                {packages.map(
                  (tour) => (
                    <option
                      key={tour.id}
                      value={tour.name}
                    >
                      {tour.name}
                    </option>
                  )
                )}
              </select>

              <select
                name="hotel"
                defaultValue=""
              >
                <option value="">
                  Select Hotel
                </option>

                {hotels.map(
                  (hotel) => (
                    <option
                      key={hotel.id}
                      value={hotel.name}
                    >
                      {hotel.name}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="formRow">
              <select
                name="transport"
                defaultValue=""
              >
                <option value="">
                  Select Transport
                </option>

                {transports.map(
                  (transport) => (
                    <option
                      key={transport.id}
                      value={transport.name}
                    >
                      {transport.name}
                    </option>
                  )
                )}
              </select>

              <select
                name="guide"
                defaultValue=""
              >
                <option value="">
                  Select Guide
                </option>

                {guides.map(
                  (guide) => (
                    <option
                      key={guide.id}
                      value={guide.name}
                    >
                      {guide.name}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="formRow">
              <input
                type="number"
                name="adults"
                min="1"
                placeholder="Number of Adults"
                required
              />

              <input
                type="number"
                name="children"
                min="0"
                placeholder="Number of Children"
              />
            </div>

            <textarea
              name="requests"
              rows={5}
              placeholder="Special Requests"
            />

            <button
              type="submit"
              className="submitBtn"
            >
              Submit Booking
            </button>
          </form>
        </section>

        {/* =========================
            CONTACT
        ========================= */}

        <section
          className="contact"
          id="contact"
        >
          <SectionTitle
            smallTitle="GET IN TOUCH"
            title="Contact Us"
            description="Have a question? Our team is ready to help plan your Nepal journey."
          />

          <div className="contactContainer">
            <div className="contactInfo">
              <h3>
                🇳🇵 Nepal Tourism
              </h3>

              <p>
                📍 Kathmandu, Nepal
              </p>

              <p>
                📞 +977 98XXXXXXXX
              </p>

              <p>
                ✉️ info@nepaltourism.com
              </p>

              <p className="contactDescription">
                Contact us for packages,
                accommodation, transport,
                guides and customised
                travel plans.
              </p>
            </div>

            <form
              className="contactForm"
              onSubmit={handleContact}
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                autoComplete="name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                autoComplete="email"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
              />

              <textarea
                name="message"
                rows={6}
                placeholder="Your Message"
                required
              />

              <button
                type="submit"
                className="submitBtn"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">
        <h3>
          🇳🇵 Nepal Tourism
        </h3>

        <p>
          Discover Nepal. Experience more.
        </p>

        <div className="footerLinks">
          <a href="#home">
            Home
          </a>

          <a href="#destinations">
            Destinations
          </a>

          <a href="#packages">
            Packages
          </a>

          <a href="#hotels">
            Hotels
          </a>

          <a href="#transport">
            Transport
          </a>

          <a href="#guides">
            Guides
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>

        <p className="copyright">
          © 2026 Nepal Tourism.
          All rights reserved.
        </p>
      </footer>
    </>
  );
}

/* =========================
   APP ROUTER
========================= */

function App() {
  return (
    <Suspense
      fallback={
        <div className="pageLoader">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/destinations"
          element={<DestinationsPage />}
        />

        <Route
          path="/packages"
          element={<PackagesPage />}
        />

        <Route
          path="/hotels"
          element={<HotelsPage />}
        />

        <Route
          path="/guides"
          element={<GuidesPage />}
        />

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/content"
          element={<ContentHelper />}
        />
      </Routes>
    </Suspense>
  );
}

export default App;