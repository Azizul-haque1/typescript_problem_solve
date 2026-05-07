# How Generics Help in TypeScript

## Introduction

Generics allow developers to create reusable and type-safe code in TypeScript.

---

## Example of Generics

```ts
function getValue<T>(value: T): T {
  return value;
}

const num = getValue<number>(10);
const text = getValue<string>("Hello");
```

Here, the same function works with different data types while keeping correct types.

---

## Benefits of Generics

- Reusable code
- Type safety
- Less code duplication

---

## Conclusion

Generics help build flexible and reusable functions without losing TypeScript’s strict typing.
