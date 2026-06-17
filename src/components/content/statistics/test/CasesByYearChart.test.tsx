import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import CasesByYearChart from "@/components/content/statistics/CasesByYearChart";


global.fetch = jest.fn();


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

describe("CasesByYearChart", () => {
  it("muestra el mensaje de error cuando la API falla", async () => {

    (fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        status: 500,
      })
    );

    render(<CasesByYearChart countries={["InvalidCountry"]} />);

    await waitFor(() =>
      expect(
        screen.getByText(
          /There was a problem retrieving data from the API/i
        )
      ).toBeInTheDocument()
    );
  });
});
