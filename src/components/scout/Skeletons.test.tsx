import { render } from "@testing-library/react";

import PlayerSkeleton from "./PlayerSkeleton";
import TeamSkeleton from "./TeamSkeleton";

describe("Scout skeletons", () => {
  it("renders team skeleton container", () => {
    const { container } = render(<TeamSkeleton />);
    const root = container.firstElementChild;

    expect(root).toBeTruthy();
    expect(root).toHaveClass("animate-pulse");
  });

  it("renders player skeleton container", () => {
    const { container } = render(<PlayerSkeleton />);
    const root = container.firstElementChild;

    expect(root).toBeTruthy();
    expect(root).toHaveClass("animate-pulse");
  });
});
