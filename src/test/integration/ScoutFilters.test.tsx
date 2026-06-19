import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ScoutFilters from "../../components/scout/ScoutFilters";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("ScoutFilters", () => {
  it("updates search and sort state from inputs", async () => {
    const { store } = renderWithProviders(<ScoutFilters />, {
      preloadedState: {
        scout: {
          search: "",
          sort: "name-asc",
          league: "PL",
          mode: "teams",
        },
      },
    });

    const searchInput = screen.getByLabelText("Search clubs");
    await userEvent.type(searchInput, "chel");
    expect(store.getState().scout.search).toBe("chel");

    const sortSelect = screen.getByLabelText("Sort By");
    await userEvent.selectOptions(sortSelect, "name-desc");
    expect(store.getState().scout.sort).toBe("name-desc");
  });

  it("changes search label and placeholder when in player mode", () => {
    renderWithProviders(<ScoutFilters />, {
      preloadedState: {
        scout: {
          search: "",
          sort: "name-asc",
          league: "PL",
          mode: "players",
        },
      },
    });

    expect(screen.getByText("Search players")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search by players...")).toBeInTheDocument();
  });
});
