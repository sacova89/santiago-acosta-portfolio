import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { Header } from "../components/Header";
import { LanguageProvider } from "../i18n";

describe("language selector", () => {
  beforeEach(() => {
    const storedValues = new Map<string, string>();
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: {
        getItem: (key: string) => storedValues.get(key) ?? null,
        setItem: (key: string, value: string) => storedValues.set(key, value),
        removeItem: (key: string) => storedValues.delete(key),
      },
    });
    window.localStorage.removeItem("santiago-portfolio-language");
    document.documentElement.lang = "es";
  });

  it("switches the header to English and remembers the selection", async () => {
    render(
      <LanguageProvider>
        <Header />
      </LanguageProvider>,
    );

    expect(screen.getByRole("navigation", { name: "Navegación principal" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cambiar idioma a inglés" }));

    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Work/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Switch language to Spanish" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await waitFor(() => {
      expect(window.localStorage.getItem("santiago-portfolio-language")).toBe("en");
      expect(document.documentElement).toHaveAttribute("lang", "en");
    });
  });
});
