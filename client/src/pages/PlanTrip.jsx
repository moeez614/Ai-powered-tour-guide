
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/PlanTrip.css";

// Destination information
const destinationDetails = [
  {
    keywords: ["hunza"],
    title: "Discover the beauty of Hunza.",
    eyebrow: "EXPLORE HUNZA VALLEY",
    caption: "Where mountains meet the sky.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
  },
  {
    keywords: ["skardu"],
    title: "Find your escape in Skardu.",
    eyebrow: "EXPLORE SKARDU",
    caption: "A journey into the extraordinary.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
  },
  {
    keywords: ["lahore"],
    title: "Experience the soul of Lahore.",
    eyebrow: "EXPLORE LAHORE",
    caption: "Where history comes alive.",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1200",
  },
];

// Default hero information
const defaultDestination = {
  title: "Let's make your next trip unforgettable.",
  eyebrow: "YOUR JOURNEY STARTS HERE",
  caption: "Somewhere beyond ordinary.",
  image:
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
};

// Travel interests
const interests = [
  "Nature",
  "Adventure",
  "Culture",
  "Food",
  "Relaxation",
  "Photography",
];

const destinationOptions = [
  {
    name: "Hunza Valley",
    location: "Gilgit-Baltistan, Pakistan",
  },
  {
    name: "Upper Hunza",
    location: "Gilgit-Baltistan, Pakistan",
  },
  {
    name: "Skardu",
    location: "Gilgit-Baltistan, Pakistan",
  },
  {
    name: "Lahore",
    location: "Punjab, Pakistan",
  },
  {
    name: "Islamabad",
    location: "Capital Territory, Pakistan",
  },
  {
    name: "Murree",
    location: "Punjab, Pakistan",
  },
  {
    name: "Naran",
    location: "Khyber Pakhtunkhwa, Pakistan",
  },
  {
    name: "Swat Valley",
    location: "Khyber Pakhtunkhwa, Pakistan",
  },
  {
    name: "Fairy Meadows",
    location: "Gilgit-Baltistan, Pakistan",
  },
  {
    name: "Karachi",
    location: "Sindh, Pakistan",
  },
];

function PlanTrip() {
  const [searchParams] = useSearchParams();
    const navigate = useNavigate();

  // Destination state
  const [destination, setDestination] = useState(
    searchParams.get("destination") || ""
  );
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Travel details
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dateError, setDateError] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("Moderate");
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  // Identify selected destination
  const normalizedDestination = destination.trim().toLowerCase();
  const matchingDestinations = destinationOptions
  .filter((place) =>
    place.name.toLowerCase().includes(normalizedDestination)
  )
  .slice(0, 5);

  const destinationInfo =
    destinationDetails.find((place) =>
      place.keywords.some((keyword) =>
        normalizedDestination.includes(keyword)
      )
    ) || defaultDestination;

  // Typewriter animation
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const headline = destinationInfo.title;
    let index = 0;

    setTypedText("");

    const typingTimer = setInterval(() => {
      index++;

      setTypedText(headline.slice(0, index));

      if (index >= headline.length) {
        clearInterval(typingTimer);
      }
    }, 20);

    return () => clearInterval(typingTimer);
  }, [destinationInfo.title]);

  // Select or remove travel interests
  function toggleInterest(interest) {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  }

  // Handle trip form submission
  
function handleSubmit(event) {
  event.preventDefault();

  const today = new Date().toLocaleDateString("en-CA");

  if (!startDate || startDate < today) {
    setDateError("Invalid date: Departure date cannot be in the past.");
    setSubmitted(false);
    return;
  }

  if (!endDate || endDate < startDate) {
    setDateError("Invalid date: Return date cannot be before departure.");
    setSubmitted(false);
    return;
  }

  setDateError("");
  setSubmitted(true);

  navigate("/itinerary", {
    state: {
      destination,
      startDate,
      endDate,
      travelers,
      budget,
      selectedInterests,
    },
  });
}

  return (
    <>
      <Navbar />

      <main className="plan-trip-page">

        {/* HERO SECTION */}
        <section className="plan-trip-hero">

          <div className="plan-trip-hero-content">

            <span className="plan-trip-eyebrow">
              {destinationInfo.eyebrow}
            </span>

            <h1>
              <em className="typing-text">
                {typedText}
                <span className="typing-cursor">|</span>
              </em>
            </h1>

            <p>
              Tell us what you love, where you want to go, and
              how you want to travel. NOCK will help you shape
              an experience worth remembering.
            </p>

            <a href="#trip-details" className="hero-scroll-link">
              Start planning <span>↓</span>
            </a>

          </div>

          <div className="plan-trip-hero-image">

            <img
              src={destinationInfo.image}
              alt={destinationInfo.caption}
            />

            <div className="hero-image-caption">
              <span>FIND YOUR NEXT ESCAPE</span>
              <strong>{destinationInfo.caption}</strong>
            </div>

          </div>

        </section>

        {/* TRIP PLANNER SECTION */}
        <section className="trip-planner-section" id="trip-details">

          <div className="planner-intro">

            <span className="plan-trip-eyebrow">
              THE DETAILS
            </span>

            <h2>Design your journey.</h2>

            <p>
              A few details are all we need to start building
              your travel experience.
            </p>

          </div>

          <form
            className="trip-planner-form"
            onSubmit={handleSubmit}
          >

            {/* DESTINATION */}
            <div className="planner-form-heading">
              <span>01</span>

              <div>
                <h3>Where do you want to go?</h3>
                <p>Choose your destination or enter your own.</p>
              </div>
</div>
<div className="planner-field">
  <label htmlFor="destination">
    Destination
  </label>

  <div className="destination-search-wrapper">
    <input
      id="destination"
      type="text"
      placeholder="Search destinations..."
      value={destination}
      autoComplete="off"
      onFocus={() => setShowSuggestions(true)}
      onChange={(event) => {
        setDestination(event.target.value);
        setShowSuggestions(true);
        setSubmitted(false);
      }}
      required
    />

    {showSuggestions && matchingDestinations.length > 0 && (
      <div className="destination-suggestions">
        {matchingDestinations.map((place) => (
          <button
            key={place.name}
            type="button"
            className="destination-suggestion"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setDestination(place.name);
              setShowSuggestions(false);
              setSubmitted(false);
            }}
          >
            <span className="suggestion-icon">
              <span>↗</span>
            </span>

            <span className="suggestion-details">
              <strong>{place.name}</strong>
              <small>{place.location}</small>
            </span>
          </button>
        ))}
      </div>
    )}
  </div>
</div>


            <div className="planner-divider" />

            {/* TRAVEL DATES */}
            <div className="planner-form-heading">
              <span>02</span>

              <div>
                <h3>When are you travelling?</h3>
                <p>Choose the dates that work for you.</p>
              </div>
            </div>

           <div className="planner-fields-grid">

  <div className="planner-field">
    <label htmlFor="start-date">Departure date</label>

    <input
      id="start-date"
      type="date"
      min={new Date().toLocaleDateString("en-CA")}
      value={startDate}
      onChange={(event) => {
        const selectedDate = event.target.value;
        setStartDate(selectedDate);

        if (endDate && endDate < selectedDate) {
          setEndDate("");
        }

        setDateError("");
        setSubmitted(false);
      }}
      required
    />
  </div>

  <div className="planner-field">
    <label htmlFor="end-date">Return date</label>

    <input
      id="end-date"
      type="date"
      min={startDate || new Date().toLocaleDateString("en-CA")}
      value={endDate}
      onChange={(event) => {
        setEndDate(event.target.value);
        setDateError("");
        setSubmitted(false);
      }}
      required
    />
  </div>

</div>

{dateError && (
  <p className="date-error" role="alert">
    {dateError}
  </p>
)}

            <div className="planner-divider" />

            {/* TRAVELLERS AND BUDGET */}
            <div className="planner-form-heading">
              <span>03</span>

              <div>
                <h3>Who's coming along?</h3>
                <p>Set the number of people joining your trip.</p>
              </div>
            </div>

            <div className="planner-fields-grid">

              <div className="planner-field">
                <label htmlFor="travelers">
                  Number of travellers
                </label>

                <select
                  id="travelers"
                  value={travelers}
                  onChange={(event) => {
                    setTravelers(event.target.value);
                    setSubmitted(false);
                  }}
                >
                  <option value="1">1 traveller</option>
                  <option value="2">2 travellers</option>
                  <option value="3">3 travellers</option>
                  <option value="4">4 travellers</option>
                  <option value="5">5 travellers</option>
                  <option value="6">6 travellers</option>
                  <option value="7+">7 or more travellers</option>
                </select>
              </div>

              <div className="planner-field">
                <label htmlFor="budget">
                  Your budget
                </label>

                <select
                  id="budget"
                  value={budget}
                  onChange={(event) => {
                    setBudget(event.target.value);
                    setSubmitted(false);
                  }}
                >
                  <option value="Budget-friendly">Budget-friendly</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Premium">Premium</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>

            </div>

            <div className="planner-divider" />

            {/* TRAVEL INTERESTS */}
            <div className="planner-form-heading">
              <span>04</span>

              <div>
                <h3>What kind of experience do you love?</h3>
                <p>Select all the things you'd enjoy during your trip.</p>
              </div>
            </div>

            <div className="interest-options">

              {interests.map((interest) => (
                <button
                  key={interest}
                  type="button"
                  className={`interest-option ${
                    selectedInterests.includes(interest)
                      ? "selected"
                      : ""
                  }`}
                  aria-pressed={selectedInterests.includes(interest)}
                  onClick={() => {
                    toggleInterest(interest);
                    setSubmitted(false);
                  }}
                >
                  <span>
                    {selectedInterests.includes(interest) ? "✓" : "+"}
                  </span>

                  {interest}
                </button>
              ))}

            </div>

            {/* SUBMIT */}
            <div className="planner-submit-area">

              <button
                type="submit"
                className="generate-trip-button"
              >
                Build my travel plan <span>→</span>
              </button>

              <p>
                Thoughtful planning. More meaningful journeys.
              </p>

            </div>

            {/* SUBMISSION PREVIEW */}
            {submitted && (
              <div className="planner-confirmation" role="status">

                <h3>Your trip details are ready!</h3>

                <p>
                  Destination: {destination}
                  <br />
                  Dates: {startDate} to {endDate}
                  <br />
                  Travellers: {travelers}
                  <br />
                  Budget: {budget}
                  <br />
                  Interests: {selectedInterests.length
                    ? selectedInterests.join(", ")
                    : "Not selected"}
                </p>

                <small>
                  This is currently a frontend preview. We'll connect
                  itinerary generation to the backend in a later step.
                </small>

              </div>
            )}

          </form>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default PlanTrip;
