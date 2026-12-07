import { describe, expect, it } from "vitest";
import { getTodoErrorMessage } from "../../src/data/todo";

describe("getTodoErrorMessage", () => {
  const fallback = "Unknown error";

  it("uses the message of a failed service call", () => {
    expect(
      getTodoErrorMessage(
        { code: "home_assistant_error", message: "List is read only" },
        fallback
      )
    ).toBe("List is read only");
  });

  it("uses the message of an Error", () => {
    expect(getTodoErrorMessage(new Error("Failed"), fallback)).toBe("Failed");
  });

  it.each([
    ["an empty message", { code: "home_assistant_error", message: "" }],
    ["a blank message", new Error("  ")],
    ["no message", { code: "unknown_error" }],
    ["undefined", undefined],
    ["null", null],
  ])("returns the fallback for %s", (_name, err) => {
    expect(getTodoErrorMessage(err, fallback)).toBe(fallback);
  });
});
