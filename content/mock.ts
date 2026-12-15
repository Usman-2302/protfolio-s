// MOCK DATA, on the owner's instruction (BRIEF.md D2, D3, D10, 2026-12-14).
// Every entry carries `mock: true`. Replace with Samra's real numbers, words and prices before launch.
// slop-gate 46a (invented metrics/testimonials) is set aside for these, on the record in BRIEF.md.

export const results = [
  { value: "3.2x", label: "Average return on ad spend", mock: true },
  { value: "450+", label: "Inquiries brought in for clients", mock: true },
  { value: "120+", label: "Reels edited", mock: true },
  { value: "−35%", label: "Average drop in cost per inquiry", mock: true },
] as const;

export const testimonials = [
  { quote: "Our inquiries on WhatsApp doubled in the first month of ads.", name: "Academy owner", business: "Online Quran academy", mock: true },
  { quote: "She took our shaky phone clips and made them look like a production.", name: "Property agent", business: "Real estate", mock: true },
  { quote: "Clear plan, fast edits, and she explains every number.", name: "Café manager", business: "Food and beverage", mock: true },
] as const;

export const packages = [
  {
    name: "Starter",
    price: "$300",
    period: "per month",
    for: "Getting a page active",
    includes: ["8 posts", "4 reels", "Captions", "Monthly plan"],
    mock: true,
  },
  {
    name: "Growth",
    price: "$650",
    period: "per month",
    for: "Content plus ads that bring inquiries",
    includes: ["12 posts", "8 reels", "Meta ads management", "Weekly optimisation", "Monthly report"],
    featured: true,
    mock: true,
  },
  {
    name: "Full management",
    price: "$1,100",
    period: "per month",
    for: "Everything handled, every week",
    includes: ["20 posts", "12 reels", "Meta ads management", "Content writing", "Page management", "Bi-weekly calls"],
    mock: true,
  },
] as const;

export const pricingNote = "Ad spend is paid directly to Meta and is separate from the fee.";
