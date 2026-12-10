import type { EducationTopic } from "../types/automotive";

export interface PowertrainComparisonRow {
  metric: string;
  petrol: string;
  diesel: string;
  hybrid: string;
  electric: string;
}

export const POWERTRAIN_COMPARISON_MATRIX: PowertrainComparisonRow[] = [
  {
    metric: "Primary Energy Source",
    petrol: "Refined Gasoline (Spark Ignition)",
    diesel: "Diesel Fuel (Compression Ignition)",
    hybrid: "Petrol + Onboard Battery (Regen + ICE)",
    electric: "Grid Electricity (High-Voltage Li-Ion/LFP Pack)",
  },
  {
    metric: "Thermal / Drive Efficiency",
    petrol: "~30% – 38% (Thermal)",
    diesel: "~40% – 45% (Thermal)",
    hybrid: "~40% – 43% (Atkinson + Motor Assist)",
    electric: "~88% – 93% (Motor & Inverter)",
  },
  {
    metric: "Torque Delivery",
    petrol: "Builds with RPM (earlier with turbo)",
    diesel: "Strong low-RPM pull (1,500–2,800 RPM)",
    hybrid: "Instant electric assist + mid-range ICE",
    electric: "100% peak torque immediately from 0 RPM",
  },
  {
    metric: "Typical Fuel / Energy Cost (India)",
    petrol: "₹6.5 – ₹9.5 / km (Estimate)",
    diesel: "₹4.8 – ₹7.2 / km (Estimate)",
    hybrid: "₹4.0 – ₹5.5 / km (Estimate)",
    electric: "₹1.2 – ₹2.0 / km home charge (Estimate)",
  },
  {
    metric: "Typical Energy Cost (USA)",
    petrol: "$0.11 – $0.16 / mile (Estimate)",
    diesel: "$0.10 – $0.14 / mile (Estimate)",
    hybrid: "$0.06 – $0.09 / mile (Estimate)",
    electric: "$0.04 – $0.06 / mile home charge (Estimate)",
  },
  {
    metric: "Routine Annual Maintenance",
    petrol: "Moderate (Oil, plugs, filters)",
    diesel: "Higher (CRDi filters, DPF, AdBlue)",
    hybrid: "Moderate-Low (Less brake wear via regen)",
    electric: "Lowest (No engine oil, spark plugs, or clutch)",
  },
  {
    metric: "Long-Term Major Component Risk",
    petrol: "Turbocharger / Timing chain (>100k km)",
    diesel: "High-pressure injectors / DPF (>100k km)",
    hybrid: "Hybrid battery pack after 8–12 years",
    electric: "HV Battery degradation / replacement after 8–15 years",
  },
  {
    metric: "Best Suited For",
    petrol: "Short city trips, spirited driving, lower purchase budget",
    diesel: "Heavy SUVs, frequent 600+ km highway runs, towing",
    hybrid: "Heavy urban commuters wanting 900+ km range without plug-ins",
    electric: "Daily urban/regional drivers with home or office charging",
  },
];

export const EDUCATION_TOPICS: EducationTopic[] = [
  {
    id: "how-cars-work",
    title: "How Cars Work: From Fuel or Battery to the Road",
    subtitle: "The complete chain connecting energy storage, torque creation, transmission, and tyres",
    readingTime: "4 min read",
    simpleSummary:
      "Every car does one fundamental job: convert stored energy (petrol, diesel, or electricity) into rotational force (torque) at the tyres, while letting the driver steer, slow down safely, and absorb road bumps.",
    keyPrinciples: [
      {
        title: "1. Energy Storage",
        detail: "Liquid fuel sits in a tank (40–85 litres) or electrical energy sits in an underfloor battery pack (40–110 kWh).",
      },
      {
        title: "2. Powerplant (Engine or Motor)",
        detail: "Combustion engines burn fuel in cylinders to spin a crankshaft; electric motors use magnetic fields to spin a rotor.",
      },
      {
        title: "3. Gearbox & Differential",
        detail: "The transmission adjusts speed vs pulling force, and the differential splits rotation smoothly between left and right driven wheels—even during turns.",
      },
      {
        title: "4. Chassis, Brakes & Suspension",
        detail: "Springs and dampers keep tyres pressed evenly on rough roads while hydraulic brakes (plus EV regeneration) convert forward motion into heat or recovered electricity.",
      },
    ],
    realWorldExamples: [
      "Front-Wheel Drive (FWD): Honda City, Tata Nexon — compact, light, predictable in rain.",
      "Rear-Wheel Drive (RWD): BMW 3 Series, Ford Mustang — balanced steering feel and acceleration grip.",
      "All-Wheel Drive (AWD/4x4): Audi Q7 quattro, Mahindra Scorpio-N 4XPLOR — sends power to all four corners for snow, mud, or high-power launches.",
    ],
    maintenanceTips: [
      "Check tyre pressures monthly—underinflated tyres hurt mileage, braking distance, and sidewall safety.",
      "Never ignore dashboard warning lights colored red (immediate stop) vs amber (service soon).",
    ],
    diagramKind: "powertrain-flow",
  },
  {
    id: "how-engines-work",
    title: "How Engines Work: The 4-Stroke Heartbeat",
    subtitle: "Intake, Compression, Power, and Exhaust explained in plain English",
    readingTime: "5 min read",
    simpleSummary:
      "Think of a cylinder like a bicycle pump closed at the top. A piston slides down to pull air in, pushes up to squeeze it tight, gets slammed downward by ignition, and pushes the smoke back out.",
    keyPrinciples: [
      {
        title: "Stroke 1 — Intake",
        detail: "Intake valve opens; piston drops downward creating suction, pulling air (and fuel mist) into the cylinder.",
      },
      {
        title: "Stroke 2 — Compression",
        detail: "Both valves snap shut; piston rises to squeeze the air-fuel mixture into ~1/10th of its volume.",
      },
      {
        title: "Stroke 3 — Power (Combustion)",
        detail: "Spark plug fires (petrol) or diesel self-ignites. Rapidly expanding gas drives the piston down, spinning the crankshaft.",
      },
      {
        title: "Stroke 4 — Exhaust",
        detail: "Exhaust valve opens; piston rises once more to sweep burnt gases toward the catalytic converter and muffler.",
      },
    ],
    realWorldExamples: [
      "At 3,000 RPM, each cylinder in a 4-stroke engine fires 1,500 times every single minute (25 explosions per second).",
    ],
    maintenanceTips: [
      "Engine oil acts as liquid armor between pistons and cylinder walls—stick strictly to manufacturer oil viscosity grades (e.g., 0W-20 or 5W-30).",
    ],
    diagramKind: "engine-cycle",
  },
  {
    id: "how-gearboxes-work",
    title: "How Gearboxes Work: Manual, Torque Converter, DCT & CVT",
    subtitle: "Why cars need gears—and how each automatic technology shifts differently",
    readingTime: "5 min read",
    simpleSummary:
      "An engine only makes strong power between ~1,500 and 6,500 RPM. Like gears on a mountain bike, 1st gear gives huge pulling force for climbing from standstill, while 6th or 8th gear lets the engine hum quietly at highway speed.",
    keyPrinciples: [
      {
        title: "Manual (MT)",
        detail: "Driver presses the clutch pedal to disconnect engine from gearbox and selects toothed gears by hand. Simple, engaging, lowest repair cost.",
      },
      {
        title: "Torque Converter Automatic (AT)",
        detail: "Uses pressurized fluid coupling instead of a dry clutch—silky smooth launches in stop-and-go traffic and handles huge torque.",
      },
      {
        title: "Dual-Clutch Transmission (DCT / DSG / PDK)",
        detail: "Two separate clutches pre-load the next gear (odd gears 1-3-5 on one shaft, even 2-4-6 on the other) for lightning-fast millisecond shifts.",
      },
      {
        title: "CVT & Single-Speed EV",
        detail: "CVTs use a steel belt on variable pulleys for stepless ratios (smooth economy); EVs need just one fixed reduction gear because motors pull smoothly from 0 to 20,000 RPM.",
      },
    ],
    realWorldExamples: [
      "Porsche PDK (DCT): Shifts in under 100 milliseconds on 911 Carrera.",
      "ZF 8-Speed AT: Used in BMW M340i and Rolls-Royce Phantom for effortless smoothness.",
      "Volkswagen Virtus 1.5 TSI EVO: Pairs with a 7-speed DSG dual-clutch.",
    ],
    maintenanceTips: [
      "In stop-and-go traffic with a DCT/AMT, shift to Neutral during long 60+ second red lights to reduce clutch heat.",
    ],
    diagramKind: "gearbox-ratios",
  },
  {
    id: "how-brakes-work",
    title: "How Braking Systems Work: Hydraulic Discs, ABS & Regen",
    subtitle: "Converting momentum safely without skidding",
    readingTime: "4 min read",
    simpleSummary:
      "Pressing the brake pedal multiplies your foot force using hydraulic brake fluid, clamping friction pads against spinning metal discs—while computers prevent wheel lockup so you can still steer.",
    keyPrinciples: [
      {
        title: "Hydraulic Multiplication",
        detail: "Incompressible brake fluid transfers pedal pressure (amplified by the vacuum/electric brake booster) equally to calipers at all four wheels.",
      },
      {
        title: "ABS (Anti-Lock Braking System)",
        detail: "Wheel speed sensors detect if a tyre stops spinning on wet/icy tarmac and rapidly pulse hydraulic pressure up to 15+ times per second so you keep steering control.",
      },
      {
        title: "EBD & Brake Assist",
        detail: "Electronic Brakeforce Distribution shifts braking bias dynamically based on passenger/cargo load.",
      },
      {
        title: "Regenerative Braking (EV & Hybrid)",
        detail: "Before friction pads even clamp hard, the electric motor reverses role into a generator—slowing the car while pouring electricity back into the battery.",
      },
    ],
    realWorldExamples: [
      "Carbon-Ceramic Brakes on Ferrari 296 GTB & Lamborghini Revuelto resist fade even past 800°C on racetracks.",
    ],
    maintenanceTips: [
      "Flush hygroscopic brake fluid every 2 years—absorbed moisture lowers boiling point and causes spongy pedals.",
    ],
    diagramKind: "braking-abs",
  },
  {
    id: "how-suspension-works",
    title: "How Suspension Works: Comfort vs Cornering Grip",
    subtitle: "Springs carry weight; shock absorbers tame bounce",
    readingTime: "4 min read",
    simpleSummary:
      "Springs absorb sharp road bumps so your spine doesn't, while fluid-filled shock absorbers (dampers) stop the car from bouncing endlessly like a pogo stick afterward.",
    keyPrinciples: [
      {
        title: "MacPherson Strut (Front)",
        detail: "Compact, lightweight spring-around-damper unit used in most hatchbacks, sedans, and compact SUVs (Tata Nexon, Honda City, VW Virtus).",
      },
      {
        title: "Double Wishbone & Multi-Link",
        detail: "Uses upper and lower control arms so tyres stay flat against the asphalt during hard cornering—standard on sports sedans and luxury SUVs.",
      },
      {
        title: "Adaptive Dampers & Air Suspension",
        detail: "Sensors read the road hundreds of times per second, adjusting damper valves or air springs to glide over potholes or stiffen on highways.",
      },
    ],
    realWorldExamples: [
      "Rolls-Royce Planar Suspension scans road surfaces ahead with cameras to pre-adjust dampers.",
    ],
    maintenanceTips: [
      "Get wheel alignment and balancing checked every 10,000 km or after hitting a severe pothole.",
    ],
    diagramKind: "suspension-geometry",
  },
  {
    id: "how-steering-works",
    title: "How Steering Systems Work: Rack & Pinion to Rear-Axle Steer",
    subtitle: "How turning the steering wheel aims both front—and sometimes rear—wheels",
    readingTime: "3 min read",
    simpleSummary:
      "A gear at the bottom of your steering column (pinion) rolls along a toothed bar (rack) that pushes tie rods left or right, aided by an electric motor so parking takes one finger.",
    keyPrinciples: [
      {
        title: "Electric Power Steering (EPS)",
        detail: "Replaced old hydraulic belt pumps in modern cars: lighter at parking speeds, firmer on motorways, and enables Lane Keep Assist.",
      },
      {
        title: "Rear-Wheel Steering (RWS)",
        detail: "Turns rear wheels opposite to front wheels at low speed (shrinking turning radius) and in the same direction at high speed (sharper lane stability).",
      },
    ],
    realWorldExamples: [
      "Audi Q7, Porsche 911 GT3, and Lamborghini Revuelto feature active rear-axle steering.",
    ],
    maintenanceTips: [
      "Avoid holding the steering wheel locked all the way to its bump stops for long seconds; listen for clunks over speed bumps (tie-rod wear).",
    ],
    diagramKind: "steering-rack",
  },
  {
    id: "how-evs-work",
    title: "How Electric Vehicles (EVs) Work",
    subtitle: "Battery chemistry, inverters, thermal cooling, and AC vs DC charging",
    readingTime: "5 min read",
    simpleSummary:
      "An EV replaces hundreds of hot engine & gearbox parts with three core blocks: a large underfloor battery pack, a power-converting inverter, and one or more compact electric motors.",
    keyPrinciples: [
      {
        title: "Battery Pack (LFP vs NMC)",
        detail: "LFP packs (like Tata Nexon.ev) tolerate 100% daily charging and extreme heat well; NMC packs (like Kia EV6, Tesla Model 3 LR) offer higher energy density for lighter long range.",
      },
      {
        title: "Inverter & BMS",
        detail: "The Battery Management System balances cell temperatures; the inverter converts battery DC into variable-frequency AC power controlled by your accelerator pedal.",
      },
      {
        title: "AC Slow vs DC Fast Charging",
        detail: "Home AC wallboxes (3.3–11 kW) take 6–10 hours; highway DC fast chargers (50–350 kW) bypass the car's onboard converter to feed the battery directly in 18–45 minutes.",
      },
    ],
    realWorldExamples: [
      "Kia EV6 uses an 800-volt architecture capable of charging 10–80% in ~18 minutes on a 350 kW DC charger.",
    ],
    maintenanceTips: [
      "Use slow AC home charging for daily routine and reserve ultra-fast DC charging for highway trips to maximize long-term battery health.",
    ],
    diagramKind: "ev-architecture",
  },
  {
    id: "how-hybrids-work",
    title: "How Hybrid Technology Works: Mild, Strong & Plug-In",
    subtitle: "Understanding MHEV, HEV, and PHEV without confusion",
    readingTime: "4 min read",
    simpleSummary:
      "Not all hybrids are equal: Mild hybrids only assist starts, Strong hybrids actually drive on electricity in city traffic without plugging in, and Plug-in hybrids (PHEVs) offer 50–100 km of pure EV range from a wall socket.",
    keyPrinciples: [
      {
        title: "48V Mild Hybrid (MHEV)",
        detail: "Small belt-starter generator smooths auto start-stop and adds brief torque assist (~5–15% economy gain). Cannot drive on electricity alone.",
      },
      {
        title: "Strong / Self-Charging Hybrid (HEV)",
        detail: "1.5–2.0 kWh battery + powerful traction motor lets the car glide silently in stop-start traffic while the petrol engine shuts off completely.",
      },
      {
        title: "Plug-In Hybrid (PHEV)",
        detail: "Large 10–38 kWh battery charges from a wall outlet for zero-fuel daily commutes, keeping a petrol engine ready for cross-country road trips.",
      },
    ],
    realWorldExamples: [
      "Strong HEV: Toyota Camry Hybrid, Honda City e:HEV, Maruti Grand Vitara Hybrid.",
      "Performance PHEV: Ferrari 296 GTB (819 HP), Lamborghini Revuelto (1,001 HP).",
    ],
    maintenanceTips: [
      "Keep hybrid battery cooling intake vents (often under rear seats) clean and unblocked by bags or floor mats.",
    ],
    diagramKind: "hybrid-split",
  },
  {
    id: "how-to-maintain-car",
    title: "How to Maintain Any Car: Complete Care Schedule",
    subtitle: "Practical intervals to double engine life and prevent expensive repairs",
    readingTime: "4 min read",
    simpleSummary:
      "Most catastrophic engine and gearbox failures start as skipped ₹3,000 ($60) fluid changes. Following time-and-distance schedules protects resale value and reliability.",
    keyPrinciples: [
      {
        title: "Monthly Checks (Free)",
        detail: "Cold tyre pressure (including spare), windshield washer fluid, wiper blades, and inspecting under the car for fluid drips.",
      },
      {
        title: "Every 10,000 km or 12 Months",
        detail: "Engine oil & oil filter replacement, air & cabin filter cleaning/replacement, brake pad thickness check, and battery health test.",
      },
      {
        title: "Every 40,000 – 80,000 km",
        detail: "Coolant flush, transmission fluid service, spark plugs (petrol), brake fluid every 2 years, and tyre rotation/replacement.",
      },
    ],
    realWorldExamples: [
      "Skipping a ₹15,000 timing belt change at 80,000 km can snap valves into pistons—causing a ₹1,50,000+ ($3,500+) rebuild.",
    ],
    maintenanceTips: [
      "Let a cold engine idle gently for 20–30 seconds before driving calmly until coolant reaches normal temperature; never rev a cold turbo engine.",
    ],
    diagramKind: "maintenance-schedule",
  },
];
