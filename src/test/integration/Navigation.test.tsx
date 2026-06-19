import { screen } from "@testing-library/react";

import Navigation from "../../components/navigation/Navigation";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("Navigation", () => {
  it("renders nav links and marks current route as active", () => {
    renderWithProviders(<Navigation />, { route: "/scout" });

    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    expect(screen.getByText("ScoutView")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Scout" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shortlist" })).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Scout" })).toHaveClass("bg-green-600");
    expect(screen.getByRole("link", { name: "Dashboard" })).not.toHaveClass("bg-green-600");
  });
});
