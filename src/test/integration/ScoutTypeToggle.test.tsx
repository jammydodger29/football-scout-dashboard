import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ScoutTypeToggle from "../../components/scout/ScoutTypeToggle";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("ScoutTypeToggle", () => {
  it("toggles scout mode between teams and players", async () => {
    const { store } = renderWithProviders(<ScoutTypeToggle />, {
      preloadedState: {
        scout: {
          search: "",
          sort: "name-asc",
          league: "PL",
          mode: "teams",
        },
      },
    });

    const toggle = screen.getByRole("button");

    expect(store.getState().scout.mode).toBe("teams");
    await userEvent.click(toggle);
    expect(store.getState().scout.mode).toBe("players");

    await userEvent.click(toggle);
    expect(store.getState().scout.mode).toBe("teams");
  });

  it("supports keyboard toggle with Enter", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(<ScoutTypeToggle />, {
      preloadedState: {
        scout: {
          search: "",
          sort: "name-asc",
          league: "PL",
          mode: "teams",
        },
      },
    });

    const toggle = screen.getByRole("button", { name: /scout mode/i });
    toggle.focus();

    await user.keyboard("{Enter}");
    expect(store.getState().scout.mode).toBe("players");
  });
});
