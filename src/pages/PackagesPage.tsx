import { Link } from "react-router";
import { packages } from "../data";

function PackagesPage() {
  return (
    <div className="fullPage">
      <div className="pageTop">
        <Link to="/" className="backBtn">
          ← Back Home
        </Link>

        <h1>Tour Packages</h1>

        <p>
          Find the perfect Nepal tour package for your next adventure.
        </p>
      </div>

      <div className="allItemsGrid">
        {packages.map((tour) => (
          <div className="packageCard" key={tour.id}>
            <div className="packageImage">
              <img
                src={tour.image}
                alt={tour.name}
              />

              <span className="packageTag">
                {tour.tag}
              </span>
            </div>

            <div className="packageContent">
              <h3>{tour.name}</h3>

              <p>📍 {tour.location}</p>
              <p>⏱️ {tour.duration}</p>

              <p className="description">
                {tour.description}
              </p>

              <div className="packageBottom">
                <div>
                  <small>From</small>
                  <h4>{tour.price}</h4>
                </div>

                <Link
                  to="/"
                  className="redBtn"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PackagesPage;