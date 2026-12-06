import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => jest.runOnlyPendingTimers());
  jest.useRealTimers();
});

test("renders the hero and every section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Arya Wadhwani/);
  ["work", "projects", "skills", "about", "highlights", "contact"].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test("About comes right after the hero, and HPE has an expandable test-lab panel", () => {
  render(<App />);
  const ids = [...document.querySelectorAll("main > section[id]")].map((s) => s.id);
  expect(ids.slice(0, 3)).toEqual(["top", "about", "work"]);
  const lab = screen.getByText("Inside the test lab").closest("details");
  expect(lab).not.toHaveAttribute("open");
  expect(within(lab).getByText("Chunklet relocation")).toBeInTheDocument();
  expect(screen.getByText(/References from HPE engineering leadership/)).toBeInTheDocument();
});

test("clicking a cluster node fails it and logs the recovery", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /^N01, healthy/ }));
  expect(screen.getByRole("button", { name: /^N01, failed/ })).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(800));
  expect(screen.getByLabelText("Cluster event log")).toHaveTextContent(/Relocating 6 chunks/);
  act(() => jest.advanceTimersByTime(5000));
  expect(screen.getByLabelText("Cluster event log")).toHaveTextContent(/healthy again/);
});

test("project flashcards flip to show how they work", () => {
  render(<App />);
  const card = screen.getByRole("article", { name: "LaunchName" });
  fireEvent.click(within(card).getByRole("button", { name: /How LaunchName works/ }));
  expect(card).toHaveClass("is-flipped");
  // focus follows to the visible face so keyboard users aren't stranded
  expect(within(card).getByRole("button", { name: /Back to LaunchName summary/ })).toHaveFocus();
});

test("selecting a skill shows where it was used", () => {
  render(<App />);
  const chip = screen.getByRole("button", { name: /^LangGraph\s*\(used in 2 places\)$/ });
  fireEvent.click(chip);
  expect(chip).toHaveAttribute("aria-pressed", "true");
  const receipt = screen.getByRole("complementary", { name: /Where LangGraph is used/ });
  expect(receipt).toHaveTextContent("Book Companion");
  expect(receipt).toHaveTextContent("Coursework Studio");
});

test("Ctrl+K opens the command menu and Escape closes it", () => {
  render(<App />);
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  const dialog = screen.getByRole("dialog", { name: "Command menu" });
  expect(dialog).toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
