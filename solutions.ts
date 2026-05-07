// Problem 1:
function filterEvenNumbers(arr: number[]): number[] {
  let eventNumbers: number[] = [];
  for (let i: number = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      eventNumbers.push(arr[i]);
    }
  }
  return eventNumbers;
}

// Problem 2:
function reverseString(str: string): string {
  const reverse = str.split("").reverse().join("");
  console.log(reverse);
  return reverse;
}

// Problem 3:
function checkType(input: string | number): string {
  if (typeof input === "number") {
    return "number";
  } else if (typeof input === "string") {
    return "string";
  } else {
    return "undefined";
  }
}

// Problem 4:

function getProperty<T, P extends keyof T>(obj: T, propName: P): T[P] {
  return obj[propName];
}

// Problem 5:

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isRead?: boolean;
}

function toggleReadStatus(obj: Book): Book {
  const newObject = { ...obj, isRead: true };
  return newObject;
}


// Problem 6:

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;
  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}



// Problem 7:

function getIntersection(arr1: number[], arr2: number[]): number[] {
  let result: number[] = [];

  for (let i: number = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        result.push(arr1[i]);
      }
    }
  }
  return result;
}