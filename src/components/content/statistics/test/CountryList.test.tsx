import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import CountryList from "../CountryList";

jest.mock("recharts", () => {
  const original = jest.requireActual("recharts");
  return {
    ...original,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="mock-container">{children}</div>
    ),
    BarChart: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="mock-barchart">{children}</div>
    ),
    Bar: () => <div data-testid="mock-bar" />,
    CartesianGrid: () => null,
    XAxis: () => null,
    YAxis: () => null,
    Tooltip: () => null,
  };
});

const mockCountries = [
  { country: "USA", cases: 100000 },
  { country: "India", cases: 95000 },
  { country: "Brazil", cases: 90000 },
  { country: "Russia", cases: 85000 },
  { country: "UK", cases: 80000 },
  { country: "France", cases: 75000 },
  { country: "Italy", cases: 70000 },
  { country: "Germany", cases: 65000 },
  { country: "Spain", cases: 60000 },
  { country: "Mexico", cases: 55000 },
];

describe("CountryList", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("displays the title and renders the chart with data", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => mockCountries,
      })
    ) as jest.Mock;

    render(<CountryList />);

    expect(
      screen.getByText("Top 10 Countries with the Most COVID Cases")
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId("mock-barchart")).toBeInTheDocument();
    });
  });

  it("displays the ErrorMessage component if loading fails", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    ) as jest.Mock;

    render(<CountryList />);

    await waitFor(() => {
      expect(
        screen.getByText(/There was a problem retrieving data from the API/i)
      ).toBeInTheDocument();
    });
  });
});
