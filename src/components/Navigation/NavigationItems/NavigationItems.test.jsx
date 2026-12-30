import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NavigationItems from "./NavigationItems";

const renderItems = (props) =>
  render(
    <MemoryRouter>
      <NavigationItems {...props} />
    </MemoryRouter>
  );

describe("<NavigationItems />", () => {
  it("renders two navigation items if not authenticated", () => {
    renderItems({});
    expect(screen.getByText("Burger Builder")).toBeTruthy();
    expect(screen.getByText("Authenticate")).toBeTruthy();
    expect(screen.queryByText("Logout")).toBeNull();
  });

  it("renders three navigation items if authenticated", () => {
    renderItems({ isAuthenticated: true });
    expect(screen.getByText("Burger Builder")).toBeTruthy();
    expect(screen.getByText("Orders")).toBeTruthy();
    expect(screen.getByText("Logout")).toBeTruthy();
  });
});
