import { describe, expect, it } from "vitest";
import { homeRoute, pageAllowed, roleChangeable, ROLE_LABELS } from "../../src/roles";

describe("roles", () => {
  it("sends each role to its home, and an account without a role to the choice", () => {
    expect(homeRoute("parent")).toBe("children");
    expect(homeRoute("teacher")).toBe("classrooms");
    expect(homeRoute(null)).toBe("role");
  });

  it("opens a page kept for a role only to that role, and the other pages to all", () => {
    expect(pageAllowed("parent", "parent")).toBe(true);
    expect(pageAllowed("parent", "teacher")).toBe(false);
    expect(pageAllowed("teacher", "parent")).toBe(false);
    expect(pageAllowed("teacher", null)).toBe(false);
    expect(pageAllowed(undefined, "teacher")).toBe(true);
    expect(pageAllowed(undefined, null)).toBe(true);
  });

  it("lets the role change only without any child nor class", () => {
    expect(roleChangeable(0, 0)).toBe(true);
    expect(roleChangeable(1, 0)).toBe(false);
    expect(roleChangeable(0, 2)).toBe(false);
  });

  it("names both roles", () => {
    expect(ROLE_LABELS).toEqual({ parent: "Parent", teacher: "Enseignant" });
  });
});
