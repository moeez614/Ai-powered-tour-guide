
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  CloudSun,
  Landmark,
  CalendarDays,
  MapPin,
  Search,
} from "lucide-react";
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
const destinations = [
  {
    name: "Hunza Valley",
    country: "Pakistan",
    category: "Mountains",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&q=85",
  },
  {
    name: "Skardu",
    country: "Pakistan",
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=85",
  },
  {
    name: "Lahore",
    country: "Pakistan",
    category: "Culture & heritage",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85",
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
    <a className="destination-card" href="/explore">
      <div className="destination-image">
        <img src={place.image} alt={place.name} loading="lazy" />
        <span className="image-category">{place.category}</span>
      </div>
      <div className="destination-info">
        <h3>{place.name}</h3>
        <p>{place.country}</p>
      </div>
    </a>
  );
}

function Home() {
  const [country, setCountry] = useState("Pakistan");
  const [search, setSearch] = useState("");

  const visibleDestinations = destinations.filter((place) => {
    const matchesCountry = place.country === country;
    const matchesSearch = place.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCountry && matchesSearch;
  });

  function handleSearch(event) {
    event.preventDefault();
    window.location.href = `/explore?q=${encodeURIComponent(search)}&country=${encodeURIComponent(country)}`;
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
            link={{ label: "Explore destinations", href: "/explore" }}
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
          <a href="/explore" className="closing-link">
            Find your next place <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>

            <Footer />

    </>
  );
}

export default Home;
