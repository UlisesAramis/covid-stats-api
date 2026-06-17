import { render, screen, waitFor, act } from "@testing-library/react";
import DeathsRadarChart from "@/components/content/statistics/DeathsRadarChart";

jest.mock("recharts", () => {
  const original = jest.requireActual("recharts");

  return {
    ...original,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 400, height: 400 }}>{children}</div>
    ),
    RadarChart: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="mock-radarchart">{children}</div>
    ),
  };
});

const mockCountries = [
  { country: "Country A", deaths: 1000 },
  { country: "Country B", deaths: 900 },
  { country: "Country C", deaths: 800 },
  { country: "Country D", deaths: 700 },
  { country: "Country E", deaths: 600 },
  { country: "Country F", deaths: 500 },
  { country: "Country G", deaths: 400 },
];


beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockCountries),
    })
  ) as jest.Mock;
});

describe("DeathsRadarChart", () => {
  test("show the correct title", () => {
    render(<DeathsRadarChart />);
    const titleElement = screen.getByText(
      /Top 6 Countries with Most COVID Deaths \(Radar\)/i
    );
    expect(titleElement).toBeInTheDocument();
  });

  test("loads data and render the mocked graph", async () => {
    await act(async () => {
      render(<DeathsRadarChart />);
    });

    await waitFor(() => {
      expect(screen.getByTestId("mock-radarchart")).toBeInTheDocument();
    });
  });

  test("show ErrorMessage component when fetch fails", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        statusText: "Internal Server Error",
      })
    ) as jest.Mock;

    render(<DeathsRadarChart />);

    await waitFor(() => {
      expect(
        screen.getByText(/There was a problem retrieving data from the API/i)
      ).toBeInTheDocument();
    });
  });

  test("check if the chart renders with the correct data", async () => {
    await act(async () => {
      render(<DeathsRadarChart />);
    });

    const list = await screen.findByTestId("country-list");
    const items = Array.from(list.querySelectorAll("li")).map(
      (li) => li.textContent
    );
    expect(items.length).toBe(6);

    const expected = mockCountries
      .sort((a, b) => b.deaths - a.deaths)
      .slice(0, 6)
      .map((c) => `${c.country} - ${c.deaths}`);

    expect(items).toEqual(expected);
  });
});
