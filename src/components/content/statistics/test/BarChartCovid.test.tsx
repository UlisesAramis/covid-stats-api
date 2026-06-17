import { render, screen } from "@testing-library/react";
import BarChartCovid from "@/components/content/statistics/BarChartCovid";
import { mockData } from "./MockData";

describe("BarChartCovid", () => {
  it("shows the chart title", () => {
    render(<BarChartCovid data={mockData} />);
    expect(
      screen.getByText(/total cases, tests, critical cases and population/i)
    ).toBeInTheDocument();
  });

  it("renders the bar chart with the correct data", () => {
    render(<BarChartCovid data={mockData} />);
    expect(screen.getByTestId("cases-value")).toHaveTextContent(
      `${mockData.cases}`
    );
    expect(screen.getByTestId("tests-value")).toHaveTextContent(
      `${mockData.tests}`
    );
    expect(screen.getByTestId("critical-value")).toHaveTextContent(
      `${mockData.critical || 0}`
    );
    expect(screen.getByTestId("population-value")).toHaveTextContent(
      `${mockData.population}`
    );
  });

  it("doesn't fail if it receives null or undefined data", () => {
    render(<BarChartCovid data={null} />);
    expect(
      screen.getByText(/there was a problem retrieving data from the api/i)
    ).toBeInTheDocument();
  });
});
