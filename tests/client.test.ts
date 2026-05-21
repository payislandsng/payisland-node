import { describe, expect, it } from "vitest";
import type { AxiosInstance } from "axios";
import { PayIsland, PayIslandApiError } from "../src/index.js";

describe("PayIsland client", () => {
  it("requires a secretKey", () => {
    expect(() => new PayIsland({ secretKey: "" })).toThrow(PayIslandApiError);
  });

  it("uses the documented PayIslands API baseURL by default", () => {
    const payisland = new PayIsland({ secretKey: "sk_test_123" });

    expect(payisland.baseURL).toBe("https://ags.payislands.com");
  });

  it("uses a custom baseURL override", () => {
    const payisland = new PayIsland({
      secretKey: "sk_test_123",
      baseURL: "http://localhost:3000",
    });

    expect(payisland.baseURL).toBe("http://localhost:3000");
  });

  it("sets the bearer auth header", () => {
    const payisland = new PayIsland({ secretKey: "sk_test_123" });
    const httpClient = (payisland as unknown as { httpClient: AxiosInstance })
      .httpClient;

    expect(httpClient.defaults.headers.Authorization).toBe(
      "Bearer sk_test_123",
    );
  });
});
