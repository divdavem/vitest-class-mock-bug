# Vitest Class Mock Bug Reproduction

This repository reproduces a bug in Vitest where using `vi.spyOn().mockImplementation()` with a class constructor causes instance methods to become `undefined`.

## Bug Description

When mocking a class constructor using `vi.spyOn()` with `.mockImplementation()`, the resulting instances lose their methods.

## Environment

- **Vitest version**: 4.1.8
- **Node.js**: 24.16.0

## Reproduction Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the test:
   ```bash
   npm test
   ```

## Expected Behavior

The test should pass. When creating an instance of the mocked class:
```typescript
const instance = new myObj.TestClass();
```

The instance should have the `method()` function available and it should return `"mocked"`.

## Actual Behavior

The test fails with:
```
AssertionError: expected 'undefined' to be 'function'

Expected: "function"
Received: "undefined"

❯ test.spec.ts:24:34
   22|   const instance = new myObj.TestClass();
   23|
   24|   expect(typeof instance.method).toBe("function");
      |                                  ^
   25|   expect(instance.method()).toBe("mocked");
```

The instance methods are `undefined`, even though the mock implementation extends the original class and overrides the method.

## Test Code

See [test.spec.ts](./test.spec.ts) for the full reproduction test case.

The test demonstrates:
1. Creating an original class with a method
2. Storing it in an object property
3. Using `vi.spyOn()` to mock the class constructor with a custom implementation
4. Creating an instance and attempting to call its method (which fails)
