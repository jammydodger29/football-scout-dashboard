import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import LeagueSelector from "../../components/scout/LeagueSelector";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("LeagueSelector", () => {
  it("renders current league and dispatches updates when changed", async () => {
    const { store } = renderWithProviders(<LeagueSelector />, {
      preloadedState: {
        scout: {
          search: "",
          sort: "name-asc",
          league: "PL",
          mode: "teams",
        },
      },
    });

    const select = screen.getByLabelText("League") as HTMLSelectElement;

    expect(select.value).toBe("PL");

    await userEvent.selectOptions(select, "PD");

    expect(store.getState().scout.league).toBe("PD");
  });
});
