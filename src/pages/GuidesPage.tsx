import { Link } from "react-router";
import { guides } from "../data";

function GuidesPage() {
  return (
    <div className="fullPage">
      <div className="pageTop">
        <Link to="/" className="backBtn">
          ← Back Home
        </Link>

        <h1>Our Local Guides</h1>

        <p>
          Meet experienced local guides who can help you explore Nepal.
        </p>
      </div>

      <div className="allItemsGrid">
        {guides.map((guide) => (
          <div className="simpleCard" key={guide.id}>
            <div className="bigIcon">
              {guide.icon}
            </div>

            <h3>{guide.name}</h3>

            <p className="highlight">
              {guide.role}
            </p>

            <p>⭐ {guide.rating}</p>

            <p>
              {guide.experience}
            </p>

            <Link
              to="/"
              className="smallBookBtn"
            >
              Select Guide
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GuidesPage;