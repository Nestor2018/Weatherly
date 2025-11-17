export function getWeatherEmoji(description: string): string {
  const desc = description.toLowerCase();
  if (desc.includes("despejado") || desc.includes("clear")) return "☀️";
  if (desc.includes("nubes") || desc.includes("cloud")) return "☁️";
  if (desc.includes("lluvia") || desc.includes("rain")) return "🌧️";
  if (desc.includes("tormenta") || desc.includes("thunder")) return "⛈️";
  if (desc.includes("nieve") || desc.includes("snow")) return "❄️";
  if (desc.includes("niebla") || desc.includes("fog") || desc.includes("mist"))
    return "🌫️";
  return "🌤️";
}
