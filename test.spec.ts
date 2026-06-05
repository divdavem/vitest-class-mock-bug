import { expect, test, vi } from "vitest";

test("vi.spyOn with class mockImplementation bug", () => {
  class OriginalClass {
    method() {
      return "original";
    }
  }

  const myObj = {
    TestClass: OriginalClass,
  };

  vi.spyOn(myObj, "TestClass").mockImplementation(
    class MockClass extends OriginalClass {
      method() {
        return "mocked";
      }
    },
  );

  const instance = new myObj.TestClass();

  expect(typeof instance.method).toBe("function");
  expect(instance.method()).toBe("mocked");
});
