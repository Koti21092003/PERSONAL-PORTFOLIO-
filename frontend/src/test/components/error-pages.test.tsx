import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ErrorPage, { ERROR_CODES } from "../../pages/ErrorPage";

const renderCode = (code: number) =>
  render(
    <MemoryRouter>
      <ErrorPage code={code} />
    </MemoryRouter>
  );

describe("Error pages", () => {
  it("covers every requested status code", () => {
    expect(ERROR_CODES).toHaveLength(40);
    expect(ERROR_CODES).toContain(418);
    expect(ERROR_CODES).toContain(511);
  });

  it.each([400, 403, 404, 418, 429, 451, 500, 502, 503, 511])(
    "renders a full-screen Home-styled page for %i",
    (code) => {
      renderCode(code);
      expect(screen.getByText(String(code))).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Back to Home/i })).toHaveAttribute("href", "/");
      expect(screen.getByRole("link", { name: /Explore Projects/i })).toHaveAttribute("href", "/projects");
    }
  );

  it("shows a server-specific label for 5xx errors", () => {
    renderCode(503);
    expect(screen.getAllByText(/Server Error/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Service Unavailable/i).length).toBeGreaterThan(0);
  });
});
