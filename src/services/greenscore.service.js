const calculateGreenScore = (company) => {
  let score = 100;

  /*
  ========================
  EMISSION PENALTIES
  ========================
  */

  if (company.totalEmission > 5000) {
    score -= 40;
  } else if (company.totalEmission > 2000) {
    score -= 25;
  } else if (company.totalEmission > 1000) {
    score -= 10;
  }

  /*
  ========================
  RENEWABLE BONUS
  ========================
  */

  if (company.renewableEnergyUsage > 50) {
    score += 10;
  }

  /*
  ========================
  CERTIFICATION BONUS
  ========================
  */

  if (
    company.certifications &&
    company.certifications.length > 0
  ) {
    score += 10;
  }

  /*
  ========================
  SCORE LIMITS
  ========================
  */

  if (score > 100) score = 100;

  if (score < 0) score = 0;

  /*
  ========================
  PERCENTILE
  ========================
  */

  let percentile = "Average";

  if (score >= 80) {
    percentile = "Excellent";
  } else if (score >= 60) {
    percentile = "Good";
  } else if (score >= 40) {
    percentile = "Moderate";
  } else {
    percentile = "Poor";
  }

  return {
    greenScore: score,
    percentile,
  };
};

module.exports = {
  calculateGreenScore,
};