import { useEffect } from "react";

export function useBackgroundImage(weatherData) {
  useEffect(() => {
    const img = new Image();

    img.src = weatherData
      ? `/bg-${weatherData.weatherCondition.toLowerCase()}-${
          weatherData.weatherIcon
        }.jpg`
      : "/bg-default.jpg";

    img.onload = () => {
      document.body.style.backgroundImage = `url(${img.src})`;
      document.body.style.backgroundAttachment = "fixed";
      document.body.style.backgroundSize = "cover";
      document.body.style.backgroundPosition = "center";
      document.body.style.transition = "all 0.5s ease";
    };
  }, [weatherData]);
}
