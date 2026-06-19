import { screen } from "@testing-library/react";

import SquadTable from "../../components/analysis/SquadTable";
import { mockSquadPlayers } from "../mocks/entities";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("SquadTable", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders players and profile links", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-02T12:00:00Z"));

    renderWithProviders(
      <SquadTable players={mockSquadPlayers} leagueCode="PL" />,
    );

    expect(screen.getByText("Position")).toBeInTheDocument();
    expect(screen.getByText("Winger")).toBeInTheDocument();
    expect(screen.getByText("England")).toBeInTheDocument();
    expect(screen.getByText("24")).toBeInTheDocument();

    const playerLink = screen.getByRole("link", { name: "Bukayo Saka" });
    expect(playerLink).toHaveAttribute("href", "/players/1?name=Saka&league=PL");
  });
});
