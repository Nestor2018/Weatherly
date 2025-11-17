import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WeatherApp from "../page";

// Mock fetch
global.fetch = jest.fn();

describe("WeatherApp", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY = "test-api-key";
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it("renders the initial component correctly", () => {
    render(<WeatherApp />);

    expect(screen.getByText("Weatherly")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Buscar ciudad...")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /buscar/i })).toBeInTheDocument();
  });

  it("displays weather information correctly after a successful search", async () => {
    const mockWeatherData = {
      name: "Madrid",
      main: {
        temp: 25.3,
        humidity: 60,
        feels_like: 24.5,
      },
      weather: [
        {
          description: "cielo despejado",
          icon: "01d",
        },
      ],
      wind: {
        speed: 5.5,
      },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockWeatherData,
    });

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "Madrid");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Madrid")).toBeInTheDocument();
    });

    // Verify that there are multiple elements with °C (temperature and feels like)
    const tempElements = screen.getAllByText(/25°C/i);
    expect(tempElements.length).toBeGreaterThan(0);

    expect(screen.getByText(/Humidity/i)).toBeInTheDocument();
    expect(screen.getByText(/60%/i)).toBeInTheDocument();
    expect(screen.getByText(/cielo despejado/i)).toBeInTheDocument();
    expect(screen.getByText(/Feels like/i)).toBeInTheDocument();
  });

  it("handles error correctly when an invalid city name is entered", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "CiudadInvalida123");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Ciudad no encontrada")).toBeInTheDocument();
    });
  });

  it("handles error correctly when API key is invalid", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
    });

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "Madrid");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Clave de API inválida")).toBeInTheDocument();
    });
  });

  it("verifies that the input field works correctly", async () => {
    render(<WeatherApp />);

    const input = screen.getByPlaceholderText(
      "Buscar ciudad...",
    ) as HTMLInputElement;

    await userEvent.type(input, "Barcelona");

    expect(input.value).toBe("Barcelona");
  });

  it("verifies that the search button is disabled when there is no text", () => {
    render(<WeatherApp />);

    const button = screen.getByRole("button", { name: /buscar/i });

    expect(button).toBeDisabled();
  });

  it("verifies that the button is enabled when there is text in the input", async () => {
    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "Madrid");

    expect(button).not.toBeDisabled();
  });

  it("shows loading state during search", async () => {
    (global.fetch as jest.Mock).mockImplementation(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                ok: true,
                json: async () => ({
                  name: "Madrid",
                  main: { temp: 25, humidity: 60, feels_like: 24 },
                  weather: [{ description: "soleado", icon: "01d" }],
                  wind: { speed: 5 },
                }),
              }),
            100,
          ),
        ),
    );

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "Madrid");
    fireEvent.click(button);

    expect(screen.getByText("Buscando...")).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  it("clears previous results when user types a new city", async () => {
    const mockWeatherData = {
      name: "Madrid",
      main: { temp: 25, humidity: 60, feels_like: 24 },
      weather: [{ description: "soleado", icon: "01d" }],
      wind: { speed: 5 },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockWeatherData,
    });

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    // First search
    await userEvent.type(input, "Madrid");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Madrid")).toBeInTheDocument();
    });

    // Clear and type new city
    await userEvent.clear(input);
    await userEvent.type(input, "Barcelona");

    // Verify that previous results were cleared
    expect(screen.queryByText("Madrid")).not.toBeInTheDocument();
  });

  it("does not perform search if field is empty", async () => {
    render(<WeatherApp />);

    const button = screen.getByRole("button", { name: /buscar/i });

    fireEvent.click(button);

    // fetch should not be called
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("handles error when API key is not configured", async () => {
    delete process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

    render(<WeatherApp />);

    const input = screen.getByPlaceholderText("Buscar ciudad...");
    const button = screen.getByRole("button", { name: /buscar/i });

    await userEvent.type(input, "Madrid");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("API key not configured")).toBeInTheDocument();
    });
  });
});
