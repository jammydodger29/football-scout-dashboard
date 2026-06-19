import { screen } from "@testing-library/react";

import Layout from "../../components/layout/Layout";
import { renderWithProviders } from "../utils/renderWithProviders";

describe("Layout", () => {
  it("renders navigation and children content", () => {
    renderWithProviders(
      <Layout>
        <div>Page Content</div>
      </Layout>,
    );

    expect(screen.getByRole("link", { name: "Skip to main content" })).toBeInTheDocument();
    expect(screen.getByRole("main", { name: "Main content" })).toBeInTheDocument();
    expect(screen.getByText("ScoutView")).toBeInTheDocument();
    expect(screen.getByText("Page Content")).toBeInTheDocument();
  });
});
