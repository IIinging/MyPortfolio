// The hidden fun facts (each one is an item in shelf.js with type "funFact").
export const funFacts = {
  globe: {
    number: 1,
    text: "I’ve been to 12 countries around the world! Thailand, Vietnam, Singapore, Malaysia, Hong Kong, Taiwan, Japan, South Korea, Canada, the US, England and Scotland — and more is coming...",
  },
  yarn: { number: 2, text: "I crochet! This yarn is probably about to become something." },
  pillow: { number: 3, text: "I love sleepies and nappies." },
  palette: { number: 4, text: "I love painting — and everything on this website is drawn by me!" },
};

export const FUN_FACT_IDS = Object.keys(funFacts);

// Shown once all three are found.
export const reward = {
  title: "You found every fun fact!",
  text: "[Bonus reward: a secret fact, a sketch, or a link to something you made for fun]",
};
