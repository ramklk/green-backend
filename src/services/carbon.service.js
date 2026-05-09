const calculateCarbonEmission = (data) => {
  /*
  ========================
  EMISSION FACTORS
  ========================
  */

  const ELECTRICITY_FACTOR = 0.82;

  const WATER_FACTOR = 0.3;

  const DIESEL_FACTOR = 2.68;

  const FLIGHT_FACTOR = 0.15;

  /*
  ========================
  SCOPE 1
  Fuel emissions
  ========================
  */

  const scope1 =
    data.fuelConsumption * DIESEL_FACTOR;

  /*
  ========================
  SCOPE 2
  Electricity emissions
  ========================
  */

  const scope2 =
    data.electricityUsage *
    ELECTRICITY_FACTOR;


    const scope3 =
    data.waterUsage * WATER_FACTOR;

  /*
  ========================
  SCOPE 3
  Travel emissions
  ========================
  */

  const scope4 =
    data.travelDistance * FLIGHT_FACTOR;

  /*
  ========================
  TOTAL EMISSIONS
  ========================
  */

  const total =
    scope1 + scope2 + scope3;

  /*
  ========================
  RECOMMENDATIONS
  ========================
  */

  const recommendations = [];

  if (scope1 > 1000) {
    recommendations.push(
      "Reduce fossil fuel usage."
    );
  }

  if (scope2 > 1000) {
    recommendations.push(
      "Adopt renewable electricity sources."
    );
  }


  if (scope3 > 1000) {
    recommendations.push(
      "Reduce water usage."
    );
  }

  if (scope4 > 500) {
    recommendations.push(
      "Reduce business travel emissions."
    );
  }

  return {
    scope1,
    scope2,
    scope3,
    scope4,
    total,
    recommendations,
  };
};

module.exports = {
  calculateCarbonEmission,
};