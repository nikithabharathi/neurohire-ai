const spamRules = {
  "earn money fast": 30,
  "no skills": 25,
  "no skills required": 30,
  "pay first": 40,
  "registration fee": 40,
  "guaranteed": 20,
  "100% placement": 25,
  "unpaid": 20,
  "work from home": 10,
  "whatsapp": 30,
  "telegram": 30,
  "limited offer": 20,
  "click here": 25,
};

function checkSpam(text) {
  const content = text.toLowerCase();
  let score = 0;
  const matchedRules = [];

  for (const rule in spamRules) {
    if (content.includes(rule)) {
      score += spamRules[rule];
      matchedRules.push(rule);
    }
  }

  const spamScore = Math.min(score, 100);

  return {
    spamScore,
    isSpam: spamScore >= 75,
    matchedRules,
  };
}

module.exports = checkSpam;
