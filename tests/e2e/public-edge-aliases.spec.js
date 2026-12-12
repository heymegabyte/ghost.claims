import { expect, test } from "@playwright/test";

test("the standard health path shares the existing liveness and OpenAPI contracts", async ({ request }) => {
  const legacy = await request.get("/health");
  const alias = await request.get("/api/health");
  for (const response of [legacy, alias]) {
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^application\/json\b/i);
    const payload = await response.json();
    expect(payload.status).toBe("ok");
    expect(payload.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(Number.isFinite(Date.parse(payload.timestamp))).toBe(true);
  }
  expect((await alias.json()).version).toBe((await legacy.json()).version);
  const documentation = await request.get("/api/v1/openapi.json");
  expect(documentation.ok()).toBe(true);
  const schema = (await documentation.json()).paths;
  expect(schema["/api/health"].get.responses).toEqual(schema["/health"].get.responses);
});

test("the standard share image serves the existing Ghost Signal PNG bytes", async ({ request }) => {
  const legacy = await request.get("/og-image.png");
  const alias = await request.get("/og.png");
  for (const response of [legacy, alias]) {
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\/png\b/i);
    expect((await response.body()).subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  }
  expect((await alias.body()).equals(await legacy.body())).toBe(true);
});
