import { render } from "@testing-library/react";
import Home from "@/app/page";

it("renders the homepage without throwing", () => {
  const { container } = render(<Home />);
  expect(container.querySelector("main")).toBeInTheDocument();
});
