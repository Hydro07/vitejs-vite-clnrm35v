import { Link } from "react-router";
import { destinations } from "../data";

function DestinationsPage() {
  return (
    <div className="fullPage">
      <div className="pageTop">
        <Link to="/" className="backBtn">
          ← Back Home
        </Link>

        <h1>Explore Nepal</h1>

        <p>
          Discover destinations across Nepal and find your next adventure.
        </p>
      </div>

      <div className="allItemsGrid">
        {destinations.map((destination) => (
          <div
            className="destinationCard"
            key={destination.id}
          >
            <img
              src={destination.image}
              alt={destination.name}
            />

            <div className="cardContent">
              <h3>{destination.name}</h3>

              <p>{destination.description}</p>

              <Link to="/" className="redButton">
                Explore Destination
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DestinationsPage;