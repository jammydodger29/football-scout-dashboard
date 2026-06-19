import { render, screen } from "@testing-library/react";
import TeamOverviewCard from "./TeamOverviewCard";

describe("TeamOverviewCard", () => {
  it("renders title and value", () => {
    render(<TeamOverviewCard title="Average Age" value={26} />);

    expect(screen.getByText("Average Age")).toBeInTheDocument();
    expect(screen.getByText("26")).toBeInTheDocument();
  });
});
