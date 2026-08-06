import { contrast } from "./utils/contrast";
import { describe, expect, it } from "vite-plus/test";

describe("approved accessible color pairs", () => {
  it.each([
    ["white on brand blue", "#FFFFFF", "#0068B7", 4.5],
    ["ink on gold", "#0B1F33", "#DDBA8F", 7],
    ["ink on soft blue", "#0B1F33", "#9FC1F9", 7],
    ["white on brand red", "#FFFFFF", "#E60012", 4.5],
    ["primary text on canvas", "#0B1F33", "#F7FAFC", 7],
    ["muted text on white", "#526577", "#FFFFFF", 4.5],
  ])("%s reaches its required ratio", (_name, foreground, background, minimum) => {
    expect(contrast(foreground as string, background as string)).toBeGreaterThanOrEqual(
      minimum as number,
    );
  });
});
