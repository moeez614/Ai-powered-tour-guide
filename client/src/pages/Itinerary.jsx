import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Itinerary.css";

// Temporary sample itinerary
const sampleTrip = {
  destination: "Hunza Valley",
  location: "Gilgit-Baltistan, Pakistan",
  duration: "5 Days",
  travelers: "2 Travellers",
  budget: "Moderate",
  dates: "20 December – 24 December",
  description:
    "Discover breathtaking mountain views, explore historic landmarks, and experience the natural beauty of Hunza Valley.",

  days: [
    {
      day: "01",
      date: "20 December",
      title: "Arrival in Hunza",
      description:
        "Settle into Hunza and explore the beautiful surroundings of Karimabad.",
      activities: [
        "Arrival and hotel check-in",
        "Explore Karimabad",
        "Visit Baltit Fort",
        "Enjoy the mountain views",
      ],
    },
    {
      day: "02",
      date: "21 December",
      title: "Discover Attabad Lake",
      description:
        "Spend the day discovering the stunning turquoise waters and surrounding landscapes.",
      activities: [
        "Visit Attabad Lake",
        "Explore nearby viewpoints",
        "Enjoy the scenery",
        "Return to accommodation",
      ],
    },
    {
      day: "03",
      date: "22 December",
      title: "Explore Passu",
      description:
        "Experience the dramatic mountain scenery and beautiful landscapes of Upper Hunza.",
      activities: [
        "Explore Passu village",
        "See the Passu Cones",
        "Visit nearby scenic locations",
        "Photography and sightseeing",
      ],
    },
    {
      day: "04",
      date: "23 December",
      title: "A Day of Exploration",
      description:
        "Enjoy a relaxed day exploring local culture, markets, and the surrounding valley.",
      activities: [
        "Explore local markets",
        "Discover local food",
        "Visit nearby viewpoints",
        "Enjoy a relaxed evening",
      ],
    },
    {
      day: "05",
      date: "24 December",
      title: "Departure",
      description:
        "Enjoy your final moments in Hunza before preparing for your return journey.",
      activities: [
        "Breakfast",
        "Hotel check-out",
        "Final sightseeing if time allows",
        "Begin return journey",
      ],
    },
  ],
};

// Destination-specific itinerary templates
const destinationItineraries = [
  {
    keywords: ["hunza", "upper hunza"],
    location: "Gilgit-Baltistan, Pakistan",
    description:
      "Discover breathtaking mountain views, historic landmarks, and the natural beauty of Hunza Valley.",
    days: [
      {
        day: "01",
        title: "Arrival in Hunza",
        description:
          "Settle into Karimabad and experience the peaceful mountain surroundings.",
        activities: [
          "Arrival and hotel check-in",
          "Explore Karimabad",
          "Visit Baltit Fort",
          "Enjoy mountain views",
        ],
      },
      {
        day: "02",
        title: "Discover Attabad Lake",
        description:
          "Explore the turquoise waters and dramatic landscapes of Attabad Lake.",
        activities: [
          "Visit Attabad Lake",
          "Enjoy a boat ride",
          "Explore nearby viewpoints",
          "Photography and sightseeing",
        ],
      },
      {
        day: "03",
        title: "Explore Upper Hunza",
        description:
          "Discover the beautiful villages and mountain scenery of Upper Hunza.",
        activities: [
          "Explore Passu village",
          "See the Passu Cones",
          "Visit Hussaini Suspension Bridge",
          "Enjoy scenic photography",
        ],
      },
      {
        day: "04",
        title: "Culture and Exploration",
        description:
          "Experience local traditions, food, and the welcoming culture of Hunza.",
        activities: [
          "Explore local markets",
          "Taste traditional Hunza food",
          "Visit Altit Fort",
          "Enjoy a relaxed evening",
        ],
      },
      {
        day: "05",
        title: "Departure",
        description:
          "Enjoy your final moments in Hunza before beginning your return journey.",
        activities: [
          "Breakfast",
          "Hotel check-out",
          "Final sightseeing",
          "Begin return journey",
        ],
      },
    ],
  },

  {
    keywords: ["skardu"],
    location: "Gilgit-Baltistan, Pakistan",
    description:
      "Experience Skardu's dramatic mountain landscapes, beautiful lakes, and rich cultural heritage.",
    days: [
      {
        day: "01",
        title: "Arrival in Skardu",
        description:
          "Arrive in Skardu and enjoy your first look at the surrounding mountains.",
        activities: [
          "Arrival and hotel check-in",
          "Explore Skardu city",
          "Visit local markets",
          "Enjoy mountain views",
        ],
      },
      {
        day: "02",
        title: "Discover Shangrila Lake",
        description:
          "Spend a memorable day exploring one of Skardu's most scenic locations.",
        activities: [
          "Visit Shangrila Resort",
          "Explore Lower Kachura Lake",
          "Enjoy lakeside views",
          "Photography and sightseeing",
        ],
      },
      {
        day: "03",
        title: "Explore Shigar Valley",
        description:
          "Discover the history and natural beauty of the beautiful Shigar Valley.",
        activities: [
          "Visit Shigar Fort",
          "Explore Shigar village",
          "Discover local culture",
          "Enjoy traditional food",
        ],
      },
      {
        day: "04",
        title: "A Day in the Mountains",
        description:
          "Experience the wide landscapes and natural beauty surrounding Skardu.",
        activities: [
          "Explore scenic viewpoints",
          "Discover local landscapes",
          "Enjoy outdoor photography",
          "Relax and explore the city",
        ],
      },
      {
        day: "05",
        title: "Departure",
        description:
          "Enjoy your final morning in Skardu before returning home.",
        activities: [
          "Breakfast",
          "Hotel check-out",
          "Final sightseeing",
          "Begin return journey",
        ],
      },
    ],
  },

  {
    keywords: ["lahore"],
    location: "Punjab, Pakistan",
    description:
      "Explore Lahore's magnificent architecture, historic streets, cultural heritage, and famous food.",
    days: [
      {
        day: "01",
        title: "Arrival in Lahore",
        description:
          "Settle into the city and discover its lively atmosphere.",
        activities: [
          "Arrival and hotel check-in",
          "Explore nearby markets",
          "Discover local restaurants",
          "Enjoy an evening walk",
        ],
      },
      {
        day: "02",
        title: "Discover Old Lahore",
        description:
          "Explore the historic heart of Lahore and its remarkable architecture.",
        activities: [
          "Visit Lahore Fort",
          "Explore Badshahi Mosque",
          "Walk through the Walled City",
          "Discover historic streets",
        ],
      },
      {
        day: "03",
        title: "Culture and Heritage",
        description:
          "Experience Lahore's artistic traditions and cultural landmarks.",
        activities: [
          "Visit Lahore Museum",
          "Explore historic architecture",
          "Discover local crafts",
          "Enjoy cultural experiences",
        ],
      },
      {
        day: "04",
        title: "A Taste of Lahore",
        description:
          "Experience the city's famous food and lively neighbourhoods.",
        activities: [
          "Explore Food Street",
          "Taste traditional Lahori food",
          "Visit local markets",
          "Enjoy the evening atmosphere",
        ],
      },
      {
        day: "05",
        title: "Departure",
        description:
          "Enjoy your final moments in Lahore before beginning your return journey.",
        activities: [
          "Breakfast",
          "Hotel check-out",
          "Final shopping",
          "Begin return journey",
        ],
      },
  
    ],
  },

  {
    keywords: ["islamabad"],
    location: "Islamabad, Pakistan",
    description: "Discover Islamabad's beautiful green spaces, scenic hills, cultural landmarks, and modern city life.",
    days: [
      {
        title: "Arrival in Islamabad",
        description: "Settle into the capital and explore its peaceful surroundings.",
        activities: ["Arrival and hotel check-in", "Explore nearby areas", "Visit a local café", "Enjoy an evening walk"],
      },
      {
        title: "Explore the Capital",
        description: "Discover Islamabad's iconic landmarks and architecture.",
        activities: ["Visit Faisal Mosque", "Explore Pakistan Monument", "Visit Lok Virsa Museum", "Discover nearby attractions"],
      },
      {
        title: "Margalla Hills",
        description: "Enjoy the natural beauty and scenic viewpoints of Islamabad.",
        activities: ["Explore Margalla Hills", "Visit Daman-e-Koh", "Enjoy scenic viewpoints", "Discover local restaurants"],
      },
      {
        title: "Lakes and City Life",
        description: "Enjoy Islamabad's outdoor spaces and lively neighbourhoods.",
        activities: ["Visit Rawal Lake", "Explore F-6 or F-7", "Enjoy local food", "Relax at a city park"],
      },
      {
        title: "Departure",
        description: "Enjoy your final moments in Islamabad before returning home.",
        activities: ["Breakfast", "Hotel check-out", "Final sightseeing if time allows", "Begin return journey"],
      },
    ],
  },

  {
    keywords: ["murree"],
    location: "Murree, Punjab, Pakistan",
    description: "Experience Murree's pine forests, mountain viewpoints, cool weather, and charming hill-station atmosphere.",
    days: [
      {
        title: "Arrival in Murree",
        description: "Arrive in the hill station and settle into your accommodation.",
        activities: ["Arrival and hotel check-in", "Explore Mall Road", "Discover nearby shops", "Enjoy mountain views"],
      },
      {
        title: "Explore Murree",
        description: "Discover the famous viewpoints and attractions of Murree.",
        activities: ["Visit Kashmir Point", "Explore Pindi Point", "Enjoy a scenic walk", "Discover local cafés"],
      },
      {
        title: "Patriata Excursion",
        description: "Spend the day exploring the scenic surroundings of Patriata.",
        activities: ["Visit Patriata", "Enjoy the chairlift or cable car if operating", "Explore forest viewpoints", "Return to Murree"],
      },
      {
        title: "Nature and Relaxation",
        description: "Enjoy the peaceful atmosphere and natural surroundings.",
        activities: ["Explore nearby pine forests", "Enjoy a relaxed breakfast", "Visit a scenic viewpoint", "Explore local markets"],
      },
      {
        title: "Departure",
        description: "Enjoy your final morning in Murree before returning home.",
        activities: ["Breakfast", "Hotel check-out", "Final sightseeing if time allows", "Begin return journey"],
      },
    ],
  },

  {
    keywords: ["naran"],
    location: "Naran, Khyber Pakhtunkhwa, Pakistan",
    description: "Discover the beautiful lakes, rivers, and mountain scenery of Naran and the Kaghan Valley.",
    days: [
      {
        title: "Arrival in Naran",
        description: "Arrive in Naran and enjoy the beautiful mountain surroundings.",
        activities: ["Arrival and hotel check-in", "Explore Naran Bazaar", "Walk beside the Kunhar River", "Enjoy local food"],
      },
      {
        title: "Lake Saif-ul-Malook",
        description: "Discover one of the region's most famous alpine lakes.",
        activities: ["Travel towards Lake Saif-ul-Malook if accessible", "Enjoy the lake scenery", "Explore nearby viewpoints", "Return to Naran"],
      },
      {
        title: "Explore the Kaghan Valley",
        description: "Discover the natural beauty and landscapes of the valley.",
        activities: ["Explore the Kunhar River", "Discover nearby villages", "Enjoy scenic photography", "Visit local markets"],
      },
      {
        title: "Lulusar and Surroundings",
        description: "Explore the scenic mountain landscapes around Lulusar.",
        activities: ["Visit Lulusar Lake if accessible", "Enjoy mountain views", "Explore scenic stops", "Return to accommodation"],
      },
      {
        title: "Departure",
        description: "Enjoy your final moments in Naran before beginning your return journey.",
        activities: ["Breakfast", "Hotel check-out", "Final riverside walk", "Begin return journey"],
      },
    ],
  },

  {
    keywords: ["swat valley", "swat"],
    location: "Swat Valley, Khyber Pakhtunkhwa, Pakistan",
    description: "Explore Swat's lush valleys, mountain landscapes, historic sites, and local culture.",
    days: [
      {
        title: "Arrival in Swat",
        description: "Arrive in Swat and discover the welcoming atmosphere of the valley.",
        activities: ["Arrival and hotel check-in", "Explore Mingora", "Visit local markets", "Enjoy a traditional dinner"],
      },
      {
        title: "Explore Malam Jabba",
        description: "Discover the mountain scenery and attractions of Malam Jabba.",
        activities: ["Visit Malam Jabba", "Enjoy mountain viewpoints", "Explore the resort area", "Return to accommodation"],
      },
      {
        title: "Discover Kalam",
        description: "Explore the beautiful landscapes and surroundings of Kalam Valley.",
        activities: ["Travel towards Kalam", "Explore the valley", "Enjoy Swat River views", "Discover local food"],
      },
      {
        title: "Lakes and Heritage",
        description: "Experience the natural and historical attractions of Swat.",
        activities: ["Visit Mahodand Lake if accessible", "Explore Swat Museum", "Discover local culture", "Enjoy a peaceful evening"],
      },
      {
        title: "Departure",
        description: "Enjoy your final moments in Swat before returning home.",
        activities: ["Breakfast", "Hotel check-out", "Final sightseeing if time allows", "Begin return journey"],
      },
    ],
  },

  {
    keywords: ["fairy meadows"],
    location: "Fairy Meadows, Gilgit-Baltistan, Pakistan",
    description: "Experience the remarkable mountain scenery, peaceful meadows, and views of Nanga Parbat.",
    days: [
      {
        title: "Journey to Fairy Meadows",
        description: "Begin your mountain adventure and reach Fairy Meadows.",
        activities: ["Travel towards Raikot Bridge", "Arrange local transport and guide", "Continue the mountain journey where conditions permit", "Settle into your accommodation"],
      },
      {
        title: "Discover Fairy Meadows",
        description: "Enjoy the peaceful surroundings and spectacular mountain scenery.",
        activities: ["Explore Fairy Meadows", "Enjoy views of Nanga Parbat", "Discover nearby forest trails", "Enjoy a mountain-view evening"],
      },
      {
        title: "Explore Beyal Camp",
        description: "Discover the surrounding mountain trails with suitable preparation.",
        activities: ["Begin a guided walk towards Beyal Camp", "Enjoy scenic viewpoints", "Take photography breaks", "Return to accommodation"],
      },
      {
        title: "A Day in the Mountains",
        description: "Enjoy a slower day surrounded by the natural beauty of the region.",
        activities: ["Enjoy a peaceful meadow walk", "Discover nearby viewpoints", "Meet local guides", "Enjoy a traditional mountain meal"],
      },
      {
        title: "Return Journey",
        description: "Prepare for the return journey from Fairy Meadows.",
        activities: ["Breakfast", "Check out of accommodation", "Return towards Raikot Bridge with local arrangements", "Continue onward journey"],
      },
    ],
  },

  {
    keywords: ["karachi"],
    location: "Karachi, Sindh, Pakistan",
    description: "Discover Karachi's coastal beauty, historic landmarks, diverse food culture, and vibrant city life.",
    days: [
      {
        title: "Arrival in Karachi",
        description: "Arrive in the city and experience its lively atmosphere.",
        activities: ["Arrival and hotel check-in", "Explore nearby areas", "Visit a local restaurant", "Enjoy an evening outing"],
      },
      {
        title: "Discover Historic Karachi",
        description: "Explore the city's important landmarks and heritage.",
        activities: ["Visit Mazar-e-Quaid", "Explore Mohatta Palace", "Discover Empress Market", "Enjoy the city's architecture"],
      },
      {
        title: "Coastal Karachi",
        description: "Enjoy the coastline and beautiful seaside surroundings.",
        activities: ["Visit Clifton Beach", "Explore the coastal area", "Discover nearby attractions", "Enjoy a seaside dinner"],
      },
      {
        title: "Food and Culture",
        description: "Experience Karachi's diverse food and cultural scene.",
        activities: ["Explore Burns Road", "Try traditional Karachi biryani", "Visit the National Museum", "Discover local markets"],
      },
      {
        title: "Departure",
        description: "Enjoy your final moments in Karachi before returning home.",
        activities: ["Breakfast", "Hotel check-out", "Final shopping if time allows", "Begin return journey"],
      },
    ],
  },

];


const destinationActivityLibrary = {
  Hunza: {
    Nature: {
      title: "Discover Hunza's Natural Beauty",
      description: "Explore the breathtaking landscapes and mountain scenery of Hunza.",
      activities: ["Visit Attabad Lake", "Explore Passu Valley", "Enjoy views of Rakaposhi", "Walk through Karimabad"],
    },
    Adventure: {
      title: "Adventure in Hunza",
      description: "Experience outdoor adventures surrounded by the Karakoram mountains.",
      activities: ["Explore Passu Suspension Bridge", "Hike a local mountain trail", "Discover Upper Hunza", "Enjoy a scenic outdoor excursion"],
    },
    Culture: {
      title: "Experience Hunza's Culture",
      description: "Discover the traditions, history, and heritage of Hunza.",
      activities: ["Visit Altit Fort", "Explore Baltit Fort", "Discover local handicrafts", "Meet local artisans"],
    },
    Food: {
      title: "Taste the Flavours of Hunza",
      description: "Discover traditional food and local dining experiences.",
      activities: ["Try traditional Chapshuro", "Taste Diram Pitti", "Explore local restaurants", "Enjoy traditional Hunza tea"],
    },
    Relaxation: {
      title: "A Peaceful Day in Hunza",
      description: "Slow down and enjoy the peaceful atmosphere of the valley.",
      activities: ["Enjoy a mountain-view breakfast", "Relax beside Attabad Lake", "Explore a quiet village", "Enjoy a peaceful evening"],
    },
    Photography: {
      title: "Capture Hunza's Beauty",
      description: "Discover beautiful locations and memorable mountain views.",
      activities: ["Photograph Passu Cones", "Capture Attabad Lake", "Visit scenic Karimabad viewpoints", "Enjoy sunset photography"],
    },
  },

  Skardu: {
    Nature: {
      title: "Discover Skardu's Natural Wonders",
      description: "Explore lakes, valleys, and dramatic mountain landscapes.",
      activities: ["Visit Upper Kachura Lake", "Explore Shangrila Lake", "Discover Shigar Valley", "Enjoy views of the surrounding mountains"],
    },
    Adventure: {
      title: "Adventure Around Skardu",
      description: "Experience outdoor exploration in the landscapes surrounding Skardu.",
      activities: ["Explore a local hiking trail", "Discover the Katpana Cold Desert", "Visit scenic mountain viewpoints", "Enjoy an outdoor excursion"],
    },
    Culture: {
      title: "Explore Skardu's Heritage",
      description: "Discover the history and traditions of the region.",
      activities: ["Visit Shigar Fort", "Explore Khaplu Palace", "Discover local handicrafts", "Experience Balti traditions"],
    },
    Food: {
      title: "Taste Traditional Balti Food",
      description: "Discover local flavours and traditional dining experiences.",
      activities: ["Try traditional Balti cuisine", "Taste local Mamtu", "Explore local restaurants", "Enjoy traditional tea"],
    },
    Relaxation: {
      title: "A Relaxing Escape in Skardu",
      description: "Enjoy peaceful lakeside surroundings and beautiful scenery.",
      activities: ["Relax beside Shangrila Lake", "Enjoy a peaceful morning", "Explore a quiet valley", "Watch the mountain sunset"],
    },
    Photography: {
      title: "Capture Skardu's Landscapes",
      description: "Explore scenic locations and capture unforgettable views.",
      activities: ["Photograph Upper Kachura Lake", "Capture Katpana Desert", "Visit Shigar Valley viewpoints", "Enjoy mountain photography"],
    },
  },

  Lahore: {
    Nature: {
      title: "Discover Green Spaces in Lahore",
      description: "Enjoy gardens, parks, and peaceful outdoor locations.",
      activities: ["Visit Shalimar Gardens", "Explore Greater Iqbal Park", "Walk through Jilani Park", "Enjoy a peaceful garden visit"],
    },
    Adventure: {
      title: "Explore Lahore",
      description: "Discover the city through walking tours and lively neighbourhoods.",
      activities: ["Explore the Walled City on foot", "Discover Anarkali Bazaar", "Walk through historic streets", "Explore Lahore's lively markets"],
    },
    Culture: {
      title: "Experience Lahore's Heritage",
      description: "Discover the architecture, history, and cultural traditions of Lahore.",
      activities: ["Visit Lahore Fort", "Explore Badshahi Mosque", "Discover Lahore Museum", "Visit the Walled City"],
    },
    Food: {
      title: "A Culinary Journey Through Lahore",
      description: "Experience the famous food and flavours of Lahore.",
      activities: ["Explore Food Street", "Try traditional Lahori breakfast", "Taste Lahori Karahi", "Discover local food markets"],
    },
    Relaxation: {
      title: "A Relaxed Day in Lahore",
      description: "Enjoy the city's gardens, cafés, and slower moments.",
      activities: ["Visit a peaceful city garden", "Enjoy a café experience", "Explore a quiet neighbourhood", "Spend a relaxing evening"],
    },
    Photography: {
      title: "Capture Historic Lahore",
      description: "Discover beautiful architecture and memorable city views.",
      activities: ["Photograph Lahore Fort", "Capture Badshahi Mosque", "Explore the Walled City's architecture", "Visit Shalimar Gardens"],
    },  
 
  },

  Islamabad: {
    Nature: {
      title: "Explore Islamabad's Natural Beauty",
      description: "Enjoy the greenery and scenic landscapes of the capital.",
      activities: ["Visit Daman-e-Koh", "Explore the Margalla Hills", "Visit Rawal Lake", "Walk through Fatima Jinnah Park"],
    },
    Adventure: {
      title: "Adventure in Islamabad",
      description: "Discover outdoor experiences around the capital.",
      activities: ["Explore Margalla hiking trails", "Discover Trail 3 or Trail 5", "Visit scenic viewpoints", "Enjoy an outdoor excursion"],
    },
    Culture: {
      title: "Discover Islamabad's Culture",
      description: "Explore cultural landmarks and heritage.",
      activities: ["Visit Faisal Mosque", "Explore Lok Virsa Museum", "Visit Pakistan Monument", "Discover local crafts"],
    },
    Food: {
      title: "Taste Islamabad",
      description: "Discover the capital's diverse food scene.",
      activities: ["Explore F-6 food spots", "Visit local restaurants", "Try Pakistani specialties", "Enjoy a traditional dinner"],
    },
    Relaxation: {
      title: "A Relaxed Day in Islamabad",
      description: "Enjoy the calm and green surroundings of the capital.",
      activities: ["Enjoy Rawal Lake views", "Visit a scenic café", "Explore a city park", "Enjoy a peaceful evening"],
    },
    Photography: {
      title: "Capture Islamabad",
      description: "Discover scenic viewpoints and beautiful landmarks.",
      activities: ["Photograph Faisal Mosque", "Capture views from Daman-e-Koh", "Visit Pakistan Monument", "Enjoy sunset photography"],
    },
  },

  Murree: {
    Nature: {
      title: "Discover Murree's Natural Beauty",
      description: "Enjoy forested hills and beautiful mountain scenery.",
      activities: ["Explore Kashmir Point", "Visit Pindi Point", "Discover the surrounding pine forests", "Enjoy mountain views"],
    },
    Adventure: {
      title: "Adventure in Murree",
      description: "Explore the hills and outdoor attractions around Murree.",
      activities: ["Explore local hiking trails", "Discover Patriata", "Enjoy a chairlift experience", "Explore scenic mountain routes"],
    },
    Culture: {
      title: "Discover Murree's Heritage",
      description: "Explore the hill station's history and local character.",
      activities: ["Walk through Mall Road", "Discover historic buildings", "Explore local markets", "Experience local traditions"],
    },
    Food: {
      title: "Taste Murree",
      description: "Enjoy warm food and local dining experiences.",
      activities: ["Try traditional Pakistani food", "Explore Mall Road cafés", "Enjoy local snacks", "Have dinner with mountain views"],
    },
    Relaxation: {
      title: "A Peaceful Escape in Murree",
      description: "Slow down and enjoy the cool mountain atmosphere.",
      activities: ["Enjoy a quiet forest walk", "Relax at Kashmir Point", "Visit a scenic café", "Enjoy a peaceful evening"],
    },
    Photography: {
      title: "Capture Murree's Beauty",
      description: "Discover beautiful hilltop views and forest scenery.",
      activities: ["Photograph Kashmir Point", "Capture pine forest landscapes", "Visit Patriata viewpoints", "Enjoy sunset photography"],
    },
  },

  Naran: {
    Nature: {
      title: "Discover Naran's Natural Wonders",
      description: "Explore rivers, lakes, and beautiful mountain valleys.",
      activities: ["Visit Lake Saif-ul-Malook", "Explore the Kunhar River", "Discover Lulusar Lake", "Enjoy the mountain scenery"],
    },
    Adventure: {
      title: "Adventure Around Naran",
      description: "Experience outdoor exploration in the Kaghan Valley.",
      activities: ["Explore a local hiking trail", "Take a jeep excursion where accessible", "Discover the surrounding valleys", "Enjoy riverside exploration"],
    },
    Culture: {
      title: "Experience Local Life in Naran",
      description: "Discover the traditions and local character of the valley.",
      activities: ["Explore Naran Bazaar", "Meet local shopkeepers", "Discover regional crafts", "Experience local hospitality"],
    },
    Food: {
      title: "Taste the Flavours of Naran",
      description: "Enjoy local food and traditional mountain dining.",
      activities: ["Try traditional trout", "Explore local restaurants", "Enjoy Pakistani barbecue", "Visit a riverside café"],
    },
    Relaxation: {
      title: "A Relaxing Escape in Naran",
      description: "Enjoy the peaceful atmosphere of the mountain valley.",
      activities: ["Relax beside the Kunhar River", "Enjoy a quiet morning", "Visit a scenic viewpoint", "Spend a peaceful evening"],
    },
    Photography: {
      title: "Capture Naran's Landscapes",
      description: "Discover beautiful lakes, rivers, and mountain views.",
      activities: ["Photograph Lake Saif-ul-Malook", "Capture the Kunhar River", "Visit Lulusar Lake", "Enjoy mountain photography"],
    },
  },

  "Swat Valley": {
    Nature: {
      title: "Discover Swat Valley's Beauty",
      description: "Explore green valleys, rivers, forests, and mountain scenery.",
      activities: ["Visit Malam Jabba", "Explore Kalam Valley", "Discover Mahodand Lake", "Enjoy Swat River views"],
    },
    Adventure: {
      title: "Adventure in Swat Valley",
      description: "Discover outdoor activities across the valley.",
      activities: ["Explore hiking trails", "Visit Malam Jabba", "Discover scenic mountain routes", "Enjoy outdoor exploration"],
    },
    Culture: {
      title: "Experience Swat's Heritage",
      description: "Discover the history and cultural traditions of Swat.",
      activities: ["Visit Swat Museum", "Explore local bazaars", "Discover Buddhist heritage sites", "Experience local traditions"],
    },
    Food: {
      title: "Taste Swat's Local Flavours",
      description: "Enjoy traditional food and local dining experiences.",
      activities: ["Try traditional trout", "Explore local restaurants", "Taste regional dishes", "Enjoy a traditional dinner"],
    },
    Relaxation: {
      title: "A Peaceful Stay in Swat",
      description: "Enjoy the peaceful rivers, valleys, and mountain surroundings.",
      activities: ["Relax beside the Swat River", "Enjoy a scenic breakfast", "Explore a quiet valley", "Enjoy a peaceful evening"],
    },
    Photography: {
      title: "Capture Swat Valley",
      description: "Discover scenic lakes, forests, and mountain viewpoints.",
      activities: ["Photograph Mahodand Lake", "Capture Kalam Valley", "Visit Malam Jabba viewpoints", "Enjoy landscape photography"],
    },
  },

  "Fairy Meadows": {
    Nature: {
      title: "Discover Fairy Meadows",
      description: "Experience the extraordinary natural beauty of the Nanga Parbat region.",
      activities: ["Enjoy views of Nanga Parbat", "Explore Fairy Meadows", "Discover nearby forest trails", "Enjoy the mountain scenery"],
    },
    Adventure: {
      title: "Adventure at Fairy Meadows",
      description: "Experience trekking and outdoor exploration in the mountains.",
      activities: ["Explore local trekking routes", "Walk towards Beyal Camp", "Discover mountain trails", "Enjoy guided outdoor exploration"],
    },
    Culture: {
      title: "Discover Local Mountain Life",
      description: "Experience the local traditions and hospitality of the region.",
      activities: ["Meet local guides", "Discover traditional mountain hospitality", "Explore local settlements", "Learn about regional life"],
    },
    Food: {
      title: "Mountain Dining Experience",
      description: "Enjoy simple meals and warm hospitality in the mountains.",
      activities: ["Enjoy a traditional mountain breakfast", "Try local meals", "Experience campsite dining", "Enjoy tea with mountain views"],
    },
    Relaxation: {
      title: "A Peaceful Mountain Escape",
      description: "Slow down and enjoy the quiet surroundings of Fairy Meadows.",
      activities: ["Enjoy a peaceful meadow walk", "Relax with mountain views", "Enjoy a quiet morning", "Watch the mountain sunset"],
    },
    Photography: {
      title: "Capture Nanga Parbat",
      description: "Discover unforgettable mountain views and natural landscapes.",
      activities: ["Photograph Nanga Parbat", "Capture Fairy Meadows", "Visit scenic forest viewpoints", "Enjoy sunrise photography"],
    },
  },

  Karachi: {
    Nature: {
      title: "Discover Karachi's Coastal Beauty",
      description: "Explore beaches and outdoor spaces across the city.",
      activities: ["Visit Clifton Beach", "Explore Hawksbay Beach", "Discover Sandspit", "Enjoy a coastal walk"],
    },
    Adventure: {
      title: "Explore Karachi",
      description: "Discover outdoor experiences and the lively energy of the city.",
      activities: ["Explore the coastline", "Discover the city on a walking tour", "Visit a local recreational attraction", "Explore the harbour area"],
    },
    Culture: {
      title: "Experience Karachi's Heritage",
      description: "Discover the city's history, architecture, and cultural diversity.",
      activities: ["Visit Mohatta Palace", "Explore Quaid-e-Azam's Mausoleum", "Discover the National Museum", "Explore Empress Market"],
    },
    Food: {
      title: "A Food Journey Through Karachi",
      description: "Experience Karachi's diverse food culture.",
      activities: ["Try traditional biryani", "Explore Burns Road", "Taste local street food", "Enjoy a seafood dinner"],
    },
    Relaxation: {
      title: "A Relaxed Day in Karachi",
      description: "Enjoy coastal views and relaxed city experiences.",
      activities: ["Enjoy a seaside breakfast", "Relax at a beach", "Visit a peaceful café", "Enjoy an evening by the coast"],
    },
    Photography: {
      title: "Capture Karachi",
      description: "Discover the city's coastal scenery and historic architecture.",
      activities: ["Photograph Clifton Beach", "Capture Mohatta Palace", "Visit Mazar-e-Quaid", "Enjoy coastal sunset photography"],
    },
  },
};

function Itinerary() {
  const location = useLocation();
  const tripData = location.state || {};

  const trip = {
    ...sampleTrip,
    ...tripData,
  };

  const normalizedDestination = trip.destination.trim().toLowerCase();

  const selectedItinerary = destinationItineraries.find((item) =>
    item.keywords.some((keyword) =>
      normalizedDestination.includes(keyword)
    )
  );

  const activeItinerary = selectedItinerary || sampleTrip;

  const finalTrip = {
    ...trip,
    location: activeItinerary.location || trip.location,
    description: activeItinerary.description || trip.description,
    days: activeItinerary.days || trip.days,
  };

  // Calculate trip duration
  const start = trip.startDate
    ? new Date(`${trip.startDate}T00:00:00`)
    : null;

  const end = trip.endDate
    ? new Date(`${trip.endDate}T00:00:00`)
    : null;

  const duration =
    start && end
      ? Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1
      : 5;

  // Format dates
  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
    });

  const dates =
    start && end
      ? `${formatDate(start)} – ${formatDate(end)}`
      : sampleTrip.dates;

  // Format traveller count
  const travelerLabel = String(trip.travelers).includes("Traveller")
    ? trip.travelers
    : trip.travelers === "7+"
      ? "7+ Travellers"
      : `${trip.travelers} ${
          trip.travelers === "1" ? "Traveller" : "Travellers"
        }`;

  // Identify destination activity library
  const destinationName = normalizedDestination.includes("hunza")
    ? "Hunza"
    : normalizedDestination.includes("skardu")
      ? "Skardu"
      : normalizedDestination.includes("lahore")
        ? "Lahore"
        : normalizedDestination.includes("islamabad")
          ? "Islamabad"
          : normalizedDestination.includes("murree")
            ? "Murree"
            : normalizedDestination.includes("naran")
              ? "Naran"
              : normalizedDestination.includes("swat")
                ? "Swat Valley"
                : normalizedDestination.includes("fairy meadows")
                  ? "Fairy Meadows"
                  : normalizedDestination.includes("karachi")
                    ? "Karachi"
                    : null;

  // Get destination-specific activities
  const destinationActivities = destinationName
    ? destinationActivityLibrary[destinationName]
    : null;

  // Get selected interests
  const selectedInterests = trip.selectedInterests || [];

  // Build personalized additional activity collection
  const personalizedDays = destinationActivities
    ? selectedInterests
        .map((interest) => destinationActivities[interest])
        .filter(Boolean)
    : [];

  // Use destination activities, or existing fallback activities
  const additionalDays = personalizedDays.length
  ? personalizedDays
  : [
      {
        title: `Explore ${trip.destination}`,
        description: `Discover more of ${trip.destination} at your own pace.`,
        activities: [
          "Explore nearby attractions",
          "Discover local culture",
          "Try local food",
          "Enjoy the surroundings",
        ],
      },
    ];

  // Generate the complete itinerary
  const itineraryDays = Array.from({ length: duration }, (_, index) => {
    let day;

    // Final day is always departure
    if (index === duration - 1) {
      day = {
        title: "Departure",
        description: `Enjoy your final moments in ${trip.destination} before beginning your return journey.`,
        activities: [
          "Breakfast",
          "Hotel check-out",
          "Final sightseeing if time allows",
          "Begin return journey",
        ],
      };
    }

    // Use destination-specific template for the first days
  
    // Use destination templates with personalized activities
    else if (index < finalTrip.days.length - 1) {
      const baseDay = finalTrip.days[index];

      if (personalizedDays.length > 0) {
        const interestIndex = index % personalizedDays.length;
        const interestDay = personalizedDays[interestIndex];

        day = {
          ...baseDay,
          description: interestDay.description,
          activities: interestDay.activities,
        };
      } else {
        day = baseDay;
      }
    }

    // Fill remaining days with personalized activities
    else {
      const extraIndex =
        (index - (finalTrip.days.length - 1)) % additionalDays.length;

      day = additionalDays[extraIndex];
    }

    // Generate the date for this day
    const dayDate = start ? new Date(start) : null;

    if (dayDate) {
      dayDate.setDate(dayDate.getDate() + index);
    }

    return {
      ...day,
      day: String(index + 1).padStart(2, "0"),
      date: dayDate ? formatDate(dayDate) : "",
    };
  });

  return (
    <>
      <Navbar />

      <main className="itinerary-page">

        <section className="itinerary-hero">
          <div className="itinerary-hero-content">
            <span className="itinerary-eyebrow">
              YOUR JOURNEY
            </span>

            <h1>
              Your next adventure
              <br />
              starts here.
            </h1>

            <p>
              Your travel experience, thoughtfully planned
              and ready to explore.
            </p>
          </div>
        </section>

        <section className="itinerary-content">

          <div className="itinerary-intro">
            <span className="itinerary-eyebrow">
              YOUR TRAVEL PLAN
            </span>

            <h2>{trip.destination}</h2>

            <p>{finalTrip.description}</p>
          </div>

          <div className="trip-overview-card">

         <div className="trip-overview-heading">
  <div>
    <span className="itinerary-eyebrow">
      TRIP OVERVIEW
    </span>

    <h3>Your journey at a glance.</h3>
  </div>

  <button
    className="itinerary-print-button"
    onClick={() => window.print()}
    type="button"
  >
    Save as PDF
  </button>
</div>

            <div className="trip-overview-grid">

              <div className="trip-overview-item">
                <span>LOCATION</span>
                <strong>{finalTrip.location}</strong>
              </div>

              <div className="trip-overview-item">
                <span>DURATION</span>
                <strong>{duration} Days</strong>
              </div>

              <div className="trip-overview-item">
                <span>TRAVEL DATES</span>
                <strong>{dates}</strong>
              </div>

              <div className="trip-overview-item">
                <span>TRAVELLERS</span>
                <strong>{travelerLabel}</strong>
              </div>

              <div className="trip-overview-item">
                <span>BUDGET</span>
                <strong>{trip.budget}</strong>
              </div>

            </div>
          </div>

          <div className="daily-itinerary">

            <div className="daily-itinerary-heading">
              <span className="itinerary-eyebrow">
                THE EXPERIENCE
              </span>

              <h2>Your journey, day by day.</h2>

              <p>
                Every day brings something new to discover.
              </p>
            </div>

            <div className="itinerary-days">

              {itineraryDays.map((day) => (
                <article
                  className="itinerary-day-card"
                  key={day.day}
                >
                  <div className="itinerary-day-number">
                    <span>DAY</span>
                    <strong>{day.day}</strong>
                  </div>

                  <div className="itinerary-day-details">

                    <span className="itinerary-day-date">
                      {day.date}
                    </span>

                    <h3>{day.title}</h3>

                    <p>{day.description}</p>

                    <div className="itinerary-activities">
                      <h4>Planned activities</h4>

                      <ul>
                        {day.activities.map((activity, index) => (
                          <li key={index}>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </article>
              ))}

            </div>
          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}


export default Itinerary;
