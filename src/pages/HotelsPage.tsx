import { Link } from "react-router";
import { hotels } from "../data";

function HotelsPage() {
  return (
    <div className="fullPage">
      <div className="pageTop">
        <Link to="/" className="backBtn">
          ← Back Home
        </Link>

        <h1>Hotels & Accommodation</h1>

        <p>
          Find comfortable accommodation throughout Nepal.
        </p>
      </div>

      <div className="allItemsGrid">
        {hotels.map((hotel) => (
          <div className="simpleCard" key={hotel.id}>
            <div className="bigIcon">
              {hotel.icon}
            </div>

            <h3>{hotel.name}</h3>

            <p>📍 {hotel.location}</p>
            <p>⭐ {hotel.rating}</p>

            <h4>
              From {hotel.price}
            </h4>

            <Link
              to="/"
              className="smallBookBtn"
            >
              Book Hotel
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HotelsPage;