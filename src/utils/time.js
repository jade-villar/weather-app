import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export function formatLocalTime(dt, timezone) {
  const localTime = dayjs.unix(dt).utcOffset(timezone / 60);
  const formattedLocalTime = localTime.format("h:mm A - ddd, MMM DD, YYYY");

  return formattedLocalTime;
}

export function formatSunriseTime(sunrise, timezone) {
  const sunriseTime = dayjs.unix(sunrise).utcOffset(timezone / 60);
  const formattedSunriseTime = sunriseTime.format("h:mm A");

  return formattedSunriseTime;
}

export function formatSunsetTime(sunset, timezone) {
  const sunsetTime = dayjs.unix(sunset).utcOffset(timezone / 60);
  const formattedSunsetTime = sunsetTime.format("h:mm A");

  return formattedSunsetTime;
}

