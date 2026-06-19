import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ShortlistButton from "../../components/shortlist/ShortlistButton";
import { mockPlayer, mockTeam } from "../mocks/entities";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("ShortlistButton", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds then removes a team from shortlist", async () => {
    const { store } = renderWithProviders(
      <ShortlistButton type="team" item={mockTeam} />,
    );

    await userEvent.click(screen.getByRole("button", { name: /add chelsea team to shortlist/i }));
    expect(store.getState().shortlist.teams).toHaveLength(1);

    await userEvent.click(screen.getByRole("button", { name: /remove chelsea team from shortlist/i }));
    expect(store.getState().shortlist.teams).toHaveLength(0);
  });

  it("adds then removes a player from shortlist", async () => {
    const { store } = renderWithProviders(
      <ShortlistButton type="player" item={mockPlayer} />,
    );

    await userEvent.click(screen.getByRole("button", { name: /add cristiano ronaldo player to shortlist/i }));
    expect(store.getState().shortlist.players).toHaveLength(1);

    await userEvent.click(screen.getByRole("button", { name: /remove cristiano ronaldo player from shortlist/i }));
    expect(store.getState().shortlist.players).toHaveLength(0);
  });

  it("can be activated with keyboard", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(
      <ShortlistButton type="team" item={mockTeam} />,
    );

    const button = screen.getByRole("button", { name: /add chelsea team to shortlist/i });
    button.focus();

    await user.keyboard("{Enter}");
    expect(store.getState().shortlist.teams).toHaveLength(1);
  });
});
