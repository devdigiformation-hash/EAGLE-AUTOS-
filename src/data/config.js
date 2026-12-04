export const SITE_CONFIG = {
  brandName: "EAGLE AUTOS",
  tagline: "....trust us with your car",
  phone: "0321 4266437",
  phoneFormatted: "+92 321 4266437",
  whatsappNumber: "923214266437",
  whatsappUrl: "https://wa.me/923214266437?text=Hello%20Eagle%20Autos,%20I%20would%20like%20to%20inquire%20about%20vehicle%20service",
  getWhatsAppQuoteUrl: (service = "General Automotive Service") => 
    `https://wa.me/923214266437?text=Hello%20Eagle%20Autos,%20I%20would%20like%20to%20get%20a%20quote%20for%20${encodeURIComponent(service)}`,
  address: "Workshop Facility, Pakistan",
  timing: "Monday – Saturday: 9:00 AM – 8:00 PM (Friday break: 1:00 PM – 2:30 PM)",
  
  services: [
    {
      id: "mechanical",
      title: "Mechanical & Suspension Repair",
      subtitle: "Precision engineering, suspension overhaul & engine diagnostics",
      videoSrc: "/videos/mechanical.mp4",
      posterSrc: "/videos/posters/mechanical.webp",
      durationSeconds: 10.0,
      featuredVehicles: "Toyota Land Cruiser & Honda City",
      description: "Complete mechanical overhaul, steering rack inspection, front & rear shock absorbers, bushing replacement, brake disc servicing, and engine performance diagnostics.",
      highlights: [
        "Comprehensive engine diagnostics & tuning",
        "Complete front & rear suspension overhaul",
        "Brake system inspection, pad replacement & rotor skimming",
        "Transmission, differential & driveline check",
        "Steering assembly, tie rod ends & ball joint service"
      ],
      whatsappServiceTag: "Mechanical & Suspension Service"
    },
    {
      id: "diagnostics",
      title: "Auto Electrical & Computer Diagnostics",
      subtitle: "OBD-II live telemetry, ECU scanning & wiring harness troubleshooting",
      videoSrc: "/videos/diagnostics.mp4",
      posterSrc: "/videos/posters/diagnostics.webp",
      durationSeconds: 10.0,
      featuredVehicles: "Toyota Fortuner & BMW 3/5 Series",
      description: "Advanced OBD-II computerized scanning, ECU fault code analysis, sensor troubleshooting (O2, MAF, ABS, TPS), wiring harness repair, and battery/alternator charging diagnostics.",
      highlights: [
        "OEM-grade OBD-II multi-system computer diagnostics",
        "ECU fault code clearing, live parameter monitoring",
        "Wiring short-circuit tracing & harness restoration",
        "Alternator, starter motor & battery health testing",
        "ABS, SRS airbag & electronic sensor calibration"
      ],
      whatsappServiceTag: "Electrical & Computer Scanning"
    },
    {
      id: "ac",
      title: "Car AC Service & Climate Care",
      subtitle: "Refrigerant recovery/recharge, pressure leak testing & compressor overhaul",
      videoSrc: "/videos/ac.mp4",
      posterSrc: "/videos/posters/ac.webp",
      durationSeconds: 10.0,
      featuredVehicles: "Toyota Fortuner & BMW Diagnostics",
      description: "Professional manifold gauge diagnosis, R134a/refrigerant vacuum & precision recharge, compressor overhaul, condenser flushing, cooling coil leak checks, and cabin filter replacement.",
      highlights: [
        "Digital manifold gauge high/low pressure diagnostic",
        "Automated refrigerant recovery, vacuum & oil refill",
        "Cooling coil (evaporator) and condenser high-pressure flush",
        "Compressor magnetic clutch & valve servicing",
        "Cabin air filter cleaning and anti-bacterial duct sanitization"
      ],
      whatsappServiceTag: "Car AC & Climate Control Service"
    },
    {
      id: "painting",
      title: "Precision Painting & Body Finishing",
      subtitle: "Bumper preparation, surface filler, spray booth masking & high-gloss clear coat",
      videoSrc: "/videos/painting.mp4",
      posterSrc: "/videos/posters/painting.webp",
      durationSeconds: 8.625, // Trimmed opening frames 0-32 with misplaced Mercedes trunk logo
      featuredVehicles: "Toyota Corolla & Mercedes-Benz Sedan",
      description: "Meticulous surface prep, dent smoothing, plastic bumper reconstruction, electrostatic masking, computerized color matching, and dust-free heated spray booth application with mirror finish.",
      highlights: [
        "Expert plastic bumper crack repair & resurfacing",
        "Multi-stage body filler smoothing and feather sanding",
        "Professional protective newspaper & film masking",
        "Computerized color-matching for exact metallic/pearl tone",
        "Durable baked clear-coat with deep optical gloss"
      ],
      whatsappServiceTag: "Car Painting & Body Finishing"
    }
  ],

  trustPillars: [
    {
      title: "Genuine Workshop Workflow",
      desc: "Every vehicle undergoes thorough inspection before work starts, with clear repair explanations and honest recommendations."
    },
    {
      title: "Qualified Technicians",
      desc: "Specialized technicians dedicated to mechanical, electrical, AC, and precision body finishing domains."
    },
    {
      title: "Transparent Communication",
      desc: "Real-time updates via WhatsApp (0321 4266437) with photos and videos of replaced parts and completed repairs."
    },
    {
      title: "Final Road Test & Quality Check",
      desc: "No vehicle leaves our workshop without comprehensive multi-point quality verification and test drive."
    }
  ]
};
