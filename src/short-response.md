# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

In **object-oriented programming**, instead of keeping data seperate from the functionality of the program like we would with **functional programming**, we encapsulate those two things together. **Encapsulation** is when we combine data and the methods that work with that data together into one object.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A **closure** is a **function** that has access to its **surrounding scope** even after the function is executed outside of that scope. When an **outer function** returns an **inner function**, the inner function will still have access to the data within the outer function even after it has been executed, which creates closure.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```
In the example above, the **outer function** `multiplyNumsBy` has the **parameter** `multiplier` which is being access by the **inner anonymous function** within the `map()` method. Normally we wouldn't be able to access the **argument** passed into `multiplier` once the `multiplyNumsBy` function has been executed. Closure however allows the anonymous function to continue accessing it.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it. 

### Response 3

The `this` **keyword** refers to the context in which it is being used. When a **method** is being **invoked** on an object, `this` refers to the object invoking the method.

In the example, the `makeNoise` method isn't working because an **arrow function** is being used instead of a **regular function**. The `this` keyword inherits its vzalue from **global scope** when used in an arrow function. Since `this` isn't refering to the **object** here, `this.name` and `this.species` returns `undefined`.
