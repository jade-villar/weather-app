export function convertTemptoCelcius(kelvinTemp) {
  const celciusTemp = (kelvinTemp - 273.15).toFixed(0);
  return celciusTemp;
}