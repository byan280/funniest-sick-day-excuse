// The Funniest Sick-Day Excuse.
// A program that prints one excuse: a short email to the team.
// One fixed message, no input, no clock, no randomness, no network,
// so every run prints exactly the same excuse, byte for byte.

const SUBJECT = "Subject: Out sick today";

const BODY = [
  "Hi team — I can't come in today.",
  "I woke up with a rash that my search history has diagnosed as",
  "either a rare tropical disease or an allergy to Mondays.",
  "The treatment is identical either way: bed, fluids, and",
  "absolutely no meetings before noon.",
  "A doctor's note is available on request. The doctor is my group chat.",
  "I've already told my houseplants, and they were very supportive.",
  "Back tomorrow, unless the rash unionizes.",
];

// Print the subject line, a blank line, then the body.
console.log([SUBJECT, "", ...BODY].join("\n"));
