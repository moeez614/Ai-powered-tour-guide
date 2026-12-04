import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const destinations = [
  {
    name: "Hunza Valley",
    country: "Pakistan",
    category: "Mountains",
    description:
      "Discover breathtaking mountain views, peaceful valleys, and unforgettable landscapes.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&q=85",
  },
  {
    name: "Skardu",
    country: "Pakistan",
    category: "Nature",
    description:
      "Explore crystal-clear lakes, dramatic mountains, and the beauty of northern Pakistan.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85",
  },
  {
    name: "Lahore",
    country: "Pakistan",
    category: "Culture & heritage",
    description:
      "Experience historic architecture, traditional food, and the vibrant spirit of Lahore.",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85",
  },
  {
    name: "Fairy Meadows",
    country: "Pakistan",
    category: "Adventure",
    description:
      "Enjoy spectacular views of Nanga Parbat and a memorable mountain adventure.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
  },
  {
    name: "Swat Valley",
    country: "Pakistan",
    category: "Nature",
    description:
      "Experience lush green valleys, flowing rivers, and beautiful mountain scenery.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85",
  },
  {
    name: "Murree",
    country: "Pakistan",
    category: "Hill station",
    description:
      "Escape into cool mountain weather, pine forests, and scenic hilltop views.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85",
  },
];


const stories = [
  {
    category: "Travel guide",
    readTime: "4 min read",
    title: "A slower way to explore the mountains",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
  },
  {
    category: "Culture",
    readTime: "3 min read",
    title: "Discovering the old streets of Lahore",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=900&q=85",
  },
];

const updates = [
  {
    type: "Weather",
    title: "Check conditions before travelling",
    detail: "Weather information will appear for your selected destinations.",
  },
  {
    type: "Heritage",
    title: "Explore cultural places near you",
    detail: "Heritage stories and site updates will be sourced and verified.",
  },
  {
    type: "Events",
    title: "Find something happening",
    detail: "Local festivals, exhibitions, and events will be shown here.",
  },
];

function SectionTitle({ eyebrow, title, description, link }) {
  return (
    <div className="section-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {link && (
        <a className="text-link" href={link.href}>
          {link.label} <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}

function DestinationCard({ place }) {
  return (
    <article className="destination-card">
      <Link
        className="destination-image"
        to={`/plan-trip?destination=${encodeURIComponent(place.name)}`}
      >
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
        />

        <span className="image-category">
          {place.category}
        </span>

        <span className="destination-image-arrow">
          ↗
        </span>
      </Link>

      <div className="destination-info">
        <div>
          <p className="destination-location">
            {place.country}
          </p>

          <h3>{place.name}</h3>

          <p className="destination-description">
            {place.description}
          </p>
        </div>

        <Link
          className="destination-explore"
          to={`/plan-trip?destination=${encodeURIComponent(place.name)}`}
        >
          Explore destination <span>→</span>
        </Link>
      </div>
    </article>
  );
}

function Home() {
  const [country, setCountry] = useState("Pakistan");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const visibleDestinations = destinations.filter((place) => {
    const matchesCountry = place.country === country;
    const matchesSearch = place.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCountry && matchesSearch;
  });

  function handleSearch(event) {
  event.preventDefault();

  navigate(
    `/plan-trip?destination=${encodeURIComponent(search)}&country=${encodeURIComponent(country)}`
  );
}

  return (
    <>
      <Navbar />

      <main id="home">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-content">
            <p className="hero-eyebrow">A little closer to somewhere new</p>
            <h1>
              The world is
              <br />
              worth <em>exploring.</em>
            </h1>
            <p className="hero-copy">
              Find places worth visiting, discover local stories, and plan
              journeys that feel like your own.
            </p>

            <form className="search-panel" onSubmit={handleSearch}>
              <label className="search-field">
                <span>Where are you looking?</span>
                <input
                  type="search"
                  placeholder="Search a place or destination"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>

              <label className="country-field">
                <span>Your country</span>
                <select
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                >
                  <option value="Pakistan">Pakistan</option>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
              </label>

              <button className="search-button" type="submit">
                Explore <span aria-hidden="true">→</span>
              </button>
            </form>
            <p className="search-note">
              Choose your country to see relevant travel recommendations.
            </p>
          </div>

          <div className="hero-caption">
            <span>01 / FIND YOUR NEXT PLACE</span>
            <span>Travel at your own pace</span>
          </div>
        </section>

        <section className="content-section" id="destinations">
          <SectionTitle
            eyebrow="Start somewhere"
            title="Places worth the journey"
            description="A few places to get your next journey started."
          link={{ label: "Explore destinations", href: "/plan-trip" }}
          />

          <div className="destination-grid">
            {visibleDestinations.length > 0 ? (
              visibleDestinations.map((place) => (
                <DestinationCard key={place.name} place={place} />
              ))
            ) : (
              <p className="empty-state">
                No demo destinations for this country yet. More destinations
                will appear when the country catalogue is connected.
              </p>
            )}
          </div>
        </section>

        <section className="updates-section" id="updates">
          <div className="updates-inner">
            <SectionTitle
              eyebrow="Know before you go"
              title="A little local context"
              description="Useful information for the places on your radar."
            />

            <div className="updates-grid">
              {updates.map((item, index) => (
                <article className="update-item" key={item.type}>
                  <div className="update-topline">
                    <span>0{index + 1}</span>
                    <span>{item.type}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  <a href="/updates" aria-label={`Read ${item.type} updates`}>
                    Discover <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section stories-section" id="stories">
          <SectionTitle
            eyebrow="Field notes"
            title="Short stories for curious travellers"
            description="Ideas, local knowledge, and inspiration for the road."
            link={{ label: "Read all stories", href: "/blogs" }}
          />

          <div className="stories-grid">
            {stories.map((story) => (
              <a className="story-card" href="/blogs" key={story.title}>
                <div className="story-image">
                  <img src={story.image} alt="" loading="lazy" />
                </div>
                <div className="story-meta">
                  <span>{story.category}</span>
                  <span>{story.readTime}</span>
                </div>
                <h3>{story.title}</h3>
                <span className="story-read">
                  Read story <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="closing-section">
          <p className="eyebrow">Your next journey starts here</p>
          <h2>Go beyond the usual.</h2>
         <a href="/plan-trip" className="closing-link">
            Find your next place <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

            <Footer />

    </>
  );
}

export default Home;
