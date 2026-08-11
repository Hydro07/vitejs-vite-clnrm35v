import { Link } from "react-router";

import {
  destinations,
  packages,
  hotels,
  guides,
  transports,
} from "../data";

function AdminDashboard() {
  return (
    <div className="adminPage">
      {/* HEADER */}
      <div className="adminHeader">
        <div>
          <span className="adminSmallTitle">
            NEPAL TOURISM
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Review website content and generate new items for data.ts.
          </p>
        </div>

        <div className="adminHeaderButtons">
          <Link
            to="/admin/content"
            className="adminMainAction"
          >
            ➕ Add Website Content
          </Link>

          <Link
            to="/"
            className="adminHomeBtn"
          >
            View Website
          </Link>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="adminStatsGrid">

        <div className="adminStatCard">
          <span>📍</span>

          <div>
            <h2>{destinations.length}</h2>
            <p>Destinations</p>
          </div>
        </div>

        <div className="adminStatCard">
          <span>🎒</span>

          <div>
            <h2>{packages.length}</h2>
            <p>Tour Packages</p>
          </div>
        </div>

        <div className="adminStatCard">
          <span>🏨</span>

          <div>
            <h2>{hotels.length}</h2>
            <p>Hotels</p>
          </div>
        </div>

        <div className="adminStatCard">
          <span>🧭</span>

          <div>
            <h2>{guides.length}</h2>
            <p>Guides</p>
          </div>
        </div>

        <div className="adminStatCard">
          <span>🚐</span>

          <div>
            <h2>{transports.length}</h2>
            <p>Transport</p>
          </div>
        </div>

      </div>

      {/* CONTENT MANAGEMENT */}
      <div className="adminSectionHeader">
        <h2>Website Content</h2>

        <p>
          Choose a section to review it or generate new content.
        </p>
      </div>

      <div className="adminGrid">

        {/* DESTINATIONS */}
        <div className="adminCard">
          <div className="adminIcon">📍</div>

          <h2>Destinations</h2>

          <p>
            Manage destination names, descriptions and images.
          </p>

          <div className="adminCardActions">
            <Link
              to="/destinations"
              className="adminSecondaryBtn"
            >
              View
            </Link>

            <Link
              to="/admin/content"
              className="adminCardBtn"
            >
              Add Content
            </Link>
          </div>
        </div>

        {/* PACKAGES */}
        <div className="adminCard">
          <div className="adminIcon">🎒</div>

          <h2>Packages</h2>

          <p>
            Manage package names, locations, prices, duration and images.
          </p>

          <div className="adminCardActions">
            <Link
              to="/packages"
              className="adminSecondaryBtn"
            >
              View
            </Link>

            <Link
              to="/admin/content"
              className="adminCardBtn"
            >
              Add Content
            </Link>
          </div>
        </div>

        {/* HOTELS */}
        <div className="adminCard">
          <div className="adminIcon">🏨</div>

          <h2>Hotels</h2>

          <p>
            Manage hotel names, locations, ratings and prices.
          </p>

          <div className="adminCardActions">
            <Link
              to="/hotels"
              className="adminSecondaryBtn"
            >
              View
            </Link>

            <Link
              to="/admin/content"
              className="adminCardBtn"
            >
              Add Content
            </Link>
          </div>
        </div>

        {/* GUIDES */}
        <div className="adminCard">
          <div className="adminIcon">🧭</div>

          <h2>Guides</h2>

          <p>
            Manage guide names, roles, ratings and experience.
          </p>

          <div className="adminCardActions">
            <Link
              to="/guides"
              className="adminSecondaryBtn"
            >
              View
            </Link>

            <Link
              to="/admin/content"
              className="adminCardBtn"
            >
              Add Content
            </Link>
          </div>
        </div>

        {/* TRANSPORT */}
        <div className="adminCard">
          <div className="adminIcon">🚐</div>

          <h2>Transport</h2>

          <p>
            Manage transport types, descriptions and prices.
          </p>

          <div className="adminCardActions">
            <Link
              to="/#transport"
              className="adminSecondaryBtn"
            >
              View
            </Link>

            <Link
              to="/admin/content"
              className="adminCardBtn"
            >
              Add Content
            </Link>
          </div>
        </div>

        {/* DATA FILE GUIDE */}
        <div className="adminCard importantCard">
          <div className="adminIcon">📝</div>

          <h2>data.ts</h2>

          <p>
            All permanent website content is stored inside
            <strong> src/data.ts</strong>.
          </p>

          <p className="adminCardNote">
            Generate code here, then paste it into the correct array in data.ts.
          </p>
        </div>

      </div>

      {/* INSTRUCTIONS */}
      <div className="adminGuideBox">

        <h2>How to Add New Website Content</h2>

        <div className="adminGuideSteps">

          <div>
            <span>1</span>

            <p>
              Click <strong>Add Website Content</strong>.
            </p>
          </div>

          <div>
            <span>2</span>

            <p>
              Select Destination, Package, Hotel, Guide or Transport.
            </p>
          </div>

          <div>
            <span>3</span>

            <p>
              Enter the information and click
              <strong> Generate Code</strong>.
            </p>
          </div>

          <div>
            <span>4</span>

            <p>
              Copy the code into the correct section of
              <strong> src/data.ts</strong>.
            </p>
          </div>

        </div>

        <div className="adminWarning">
          <strong>Important:</strong> Each new item must have a unique
          <code> id</code>. The Content Generator calculates the next ID
          automatically.
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;