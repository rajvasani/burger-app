import React from "react";
import { render, screen } from "@testing-library/react";
import { BurgerBuilder } from "./BurgerBuilder";

describe("<BurgerBuilder />", () => {
  it("renders build controls when receiving ingredients", () => {
    render(
      <BurgerBuilder
        onInitIngredients={() => {}}
        ings={{ salad: 0, bacon: 0, cheese: 0, meat: 0 }}
        price={4}
        isAuthenticated={false}
      />
    );
    expect(screen.getByText(/current price/i)).toBeTruthy();
  });
});
