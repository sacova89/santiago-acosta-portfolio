import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "../components/Header";
import { ProjectGallery } from "../components/ProjectGallery";
import { LanguageProvider } from "../i18n";

describe("project gallery sections", () => {
  it("shows web work first and lets visitors browse categories in both languages", () => {
    render(
      <LanguageProvider>
        <Header />
        <ProjectGallery />
      </LanguageProvider>,
    );

    expect(screen.getByRole("heading", { name: "Proyectos web" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Optimum Ergo" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Proyecto Optimum Ergo" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Proyecto HR Software Finder" })).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Proyecto GreenRiver Technology World" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Tienda Specialized · Pereira" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Render 3D\s*0?2/ }));
    expect(
      screen.getByRole("heading", { name: "Renderizado 3D y espacios comerciales" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tienda Specialized · Pereira" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Proyecto Tienda Specialized · Pereira" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Stand promocional" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Proyecto Stand promocional" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cambiar idioma a inglés" }));
    expect(
      screen.getByRole("heading", { name: "3D rendering & retail spaces" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Project Promotional booth" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Web projects\s*0?3/ }));

    expect(screen.getByRole("heading", { name: "Selected web projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "HR Software Finder" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Project HR Software Finder" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Specialized Store · Pereira" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Design & branding\s*0?2/ }));
    expect(screen.getByRole("img", { name: "Project Kool Kats" })).toBeInTheDocument();
  });
});
