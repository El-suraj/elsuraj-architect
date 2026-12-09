import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProjectsSection from "@/components/ProjectsSection";
import ContactFooter from "@/components/ContactFooter";
import { archive, projects } from "@/lib/projects";

afterEach(cleanup);
describe("project portfolio", () => {
  it("renders every case study once on the default view", () => {
    render(<ProjectsSection />);
    for (const project of projects) {
      expect(screen.getAllByRole("heading", { name: project.title })).toHaveLength(1);
    }
  });
  it("filters the index without removing the featured projects", () => {
    render(<ProjectsSection />);
    const filter = screen.getByRole("button", { name: "Web3" });
    fireEvent.click(filter);
    expect(filter).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: "TrustPay AI" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Egypt Plugs" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Grooveli" })).not.toBeInTheDocument();
  });
  it("opens and dismisses the detailed Egypt Plugs case study", () => {
    render(<ProjectsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Case study: Egypt Plugs" }));
    const dialog = screen.getByRole("dialog", { name: "Egypt Plugs" });
    expect(within(dialog).getByText(/18 of 18 local manual/)).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("keeps valid GitHub URLs for the archive and avoids a fake contact submission", () => {
    expect(archive.length).toBeGreaterThan(10);
    for (const repo of archive) expect(new URL(repo.url).origin).toBe("https://github.com");
    render(<ContactFooter paused={false} onToggleMotion={() => {}} />);
    expect(screen.getByRole("link", { name: "Business WhatsApp" })).toHaveAttribute("href", "https://wa.me/2347078169176");
    expect(screen.getByRole("link", { name: "X profile: @_elsuraj" })).toHaveAttribute("href", "https://x.com/_elsuraj");
    expect(screen.queryByRole("button", { name: /send inquiry/i })).not.toBeInTheDocument();
  });
});
