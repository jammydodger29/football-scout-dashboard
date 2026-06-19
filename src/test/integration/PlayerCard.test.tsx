import { screen } from "@testing-library/react";

import PlayerCard from "../../components/scout/PlayerCard";
import { mockPlayer } from "../mocks/entities";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("PlayerCard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders player metadata and route link", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-02T12:00:00Z"));

    renderWithProviders(<PlayerCard player={mockPlayer} />);

    expect(screen.getByRole("heading", { name: "Cristiano Ronaldo" })).toBeInTheDocument();
    expect(screen.getByText("Attacker")).toBeInTheDocument();
    expect(screen.getByText("Portugal")).toBeInTheDocument();
    expect(screen.getByText("Age: 41")).toBeInTheDocument();
    expect(screen.getByText("Al Nassr")).toBeInTheDocument();

    const link = screen.getByRole("link", { name: /cristiano ronaldo/i });
    expect(link).toHaveAttribute("href", "/players/7?name=Ronaldo&league=SA");
  });
});
