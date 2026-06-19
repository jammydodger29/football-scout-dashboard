import { screen } from "@testing-library/react";

import TeamCard from "../../components/scout/TeamCard";
import { mockTeam } from "../mocks/entities";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("TeamCard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders team details and link", () => {
    renderWithProviders(<TeamCard team={mockTeam} />);

    expect(screen.getByRole("heading", { name: "Chelsea" })).toBeInTheDocument();
    expect(screen.getByText("1905")).toBeInTheDocument();
    expect(screen.getByText("Stamford Bridge")).toBeInTheDocument();
    expect(screen.getByText("CHE")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /chelsea/i });
    expect(link).toHaveAttribute("href", "/teams/5");
  });
});
