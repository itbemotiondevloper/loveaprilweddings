export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "booking-timeline",
    question: "How far in advance should we book Love April Weddings?",
    answer:
      "Ideally, couples should reach out three to six months in advance. This allows us the time and creative space to thoughtfully shape your celebration, secure preferred venues, and coordinate every detail with care.",
  },
  {
    id: "destination-weddings",
    question: "Do you plan destination weddings?",
    answer:
      "Yes, destination weddings are supported. Whether you envision a celebration at a heritage palace, a coastal resort, a private garden estate, or a mountain retreat, we curate and manage the experience seamlessly.",
  },
  {
    id: "team-structure",
    question: "How large is your planning team?",
    answer:
      "Our core team consists of two dedicated planners. For larger celebrations, we bring in selected, trusted professionals so that every aspect of your wedding receives focused personal attention.",
  },
  {
    id: "planning-investment",
    question: "What is the starting investment for your planning services?",
    answer:
      "Planning services start at ₹5 lakh per wedding, depending on the scope, number of functions, and overall scale of your celebration.",
  },
  {
    id: "individual-functions",
    question: "Can we engage you for individual wedding functions rather than the entire wedding?",
    answer:
      "Yes. We take on individual wedding functions as well as complete multi-day celebrations, tailoring our involvement to what your celebration requires.",
  },
  {
    id: "monthly-capacity",
    question: "How many weddings do you take on at a time?",
    answer:
      "We focus on one wedding at a time and limit our monthly workload according to the scale of each event, ensuring your celebration receives our undivided attention.",
  },
  {
    id: "weather-contingency",
    question: "How do you handle weather contingencies for outdoor celebrations?",
    answer:
      "Weather contingency plans are activated two to three days before an event, depending on the forecast, allowing us to transition smoothly without compromising the atmosphere of your celebration.",
  },
  {
    id: "on-site-challenges",
    question: "How are unexpected on-site challenges managed during the wedding?",
    answer:
      "On-site challenges are managed calmly and discreetly according to the circumstances, so you and your families can remain completely present in the celebration.",
  },
];
