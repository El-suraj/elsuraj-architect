import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import HeroTerminal from "@/components/HeroTerminal";

it("shows Elsuraj’s supplied portrait without replacing the project and contact entry points", () => {
  render(<HeroTerminal />);
  expect(screen.getByRole("img", { name: "Portrait of Surajo Hussaini" })).toHaveAttribute("src", "/surajo-hussaini.jpg");
  expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "#lab");
  expect(screen.getByRole("link", { name: "Get in touch" })).toHaveAttribute("href", "#contact");
});
