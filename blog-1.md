1. Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

# Why `any` is a Type Safety Hole and Why `unknown` is Safer

## Introduction

In TypeScript, `any` and `unknown` are used for handling dynamic data. Both can store any value, but they differ in safety.

---

## Why `any` is Unsafe

The `any` type disables TypeScript’s type checking.

```ts
let value: any = "Hello";

value.toUpperCase();
value.fakeMethod();

TypeScript will not show errors, even for invalid methods. This can cause runtime errors, which is why any is called a type safety hole.

Why unknown is Safer

The unknown type also accepts any value, but requires type checking before use.

let value: unknown = "TypeScript";

// Error without checking
// value.toUpperCase();
Type Narrowing

Type narrowing means checking a variable’s type before using it.

function printValue(value: unknown) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return "Not a string";
}

Here, typeof value === "string" narrows unknown into string.

Conclusion

any removes type safety and may create bugs. unknown is safer because it forces proper type checking through type narrowing.