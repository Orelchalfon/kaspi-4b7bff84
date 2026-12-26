import { describe, expect, it } from "vitest";
import { getRouter } from "../src/router";

describe("parent call transcript route", () => {
  it("is not nested under the tutor page, which has no <Outlet/> to show it in", () => {
    const route = getRouter().routesByPath["/parent/tutors/$tutorId/sessions/$sessionId"];
    expect(route.parentRoute.id).toBe("/parent");
  });
});
