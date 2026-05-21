import { describe, expect, it } from "vitest";
import { PayIsland, PayIslandApiError } from "../src/index.js";

describe("PayIsland client", () => {
  it("requires a secretKey", () => {
    expect(() => new PayIsland({ secretKey: "" })).toThrow(PayIslandApiError);
  });

  it("uses the sandbox baseURL by default", () => {
    const payisland = new PayIsland({ secretKey: "sk_test_123" });

    expect(payisland.baseURL).toBe("https://sandbox-api.payislands.com");
  });

  it("uses the sandbox baseURL when selected", () => {
    const payisland = new PayIsland({
      secretKey: "sk_test_123",
      environment: "sandbox",
    });

    expect(payisland.baseURL).toBe("https://sandbox-api.payislands.com");
  });

  it("uses the live baseURL when selected", () => {
    const payisland = new PayIsland({
      secretKey: "sk_live_123",
      environment: "live",
    });

    expect(payisland.baseURL).toBe("https://api.payislands.com");
  });

  it("uses a custom baseURL override", () => {
    const payisland = new PayIsland({
      secretKey: "sk_test_123",
      baseURL: "http://localhost:3000",
    });

    expect(payisland.baseURL).toBe("http://localhost:3000");
  });
});
