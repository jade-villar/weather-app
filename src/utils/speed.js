export function convertSpeedtoKm(milesSpeed) {
  const kmSpeed = (milesSpeed * 3.6).toFixed(1);
  return `${kmSpeed} km/h`;
}