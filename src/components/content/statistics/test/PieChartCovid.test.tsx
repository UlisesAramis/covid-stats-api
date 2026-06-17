import { render, screen } from "@testing-library/react";
import RadialChartCovid from "@/components/content/statistics/RadialChartCovid";
import { mockData } from "./MockData";

describe("RadialChartCovid", () => {
  it("shows the chart title", () => {
    render(<RadialChartCovid data={mockData} />);
    expect(
      screen.getByText(/changes in covid-19 statistics/i)
    ).toBeInTheDocument();
  });

  it("renders the radial chart with the correct data", () => {
    render(<RadialChartCovid data={mockData} />);
    expect(screen.getByTestId("recovered-value")).toHaveTextContent("120000");
    expect(screen.getByTestId("new-cases-value")).toHaveTextContent("300");
    expect(screen.getByTestId("new-deaths-value")).toHaveTextContent("10");
  });

  it("doesn't fail if it receives null or undefined data", () => {
    render(<RadialChartCovid data={null} />);
    expect(
      screen.getByText(/there was a problem retrieving data from the api/i)
    ).toBeInTheDocument();
  });
});
