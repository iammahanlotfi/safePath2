
/* =========================================
   1. Constants
========================================= */

const EARTH_RADIUS = 6371000;

/* =========================================
   2. Convert Degrees to Radians
========================================= */

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

/* =========================================
   3. Calculate Geographic Distance
========================================= */

export function calculateGeographicDistance(
  firstPoint,
  secondPoint
) {
  const firstLatitude = toRadians(firstPoint.lat);
  const secondLatitude = toRadians(secondPoint.lat);

  const latitudeDifference = toRadians(
    secondPoint.lat - firstPoint.lat
  );

  const longitudeDifference = toRadians(
    secondPoint.lon - firstPoint.lon
  );

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;

  const normalizedA = Math.min(1, Math.max(0, a));

  const c =
    2 *
    Math.atan2(
      Math.sqrt(normalizedA),
      Math.sqrt(1 - normalizedA)
    );

  return EARTH_RADIUS * c;
}
