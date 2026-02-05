# Module 413 | Mod 6 | Lab 6.1: TypeScript and Object-Oriented Programming

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Questions](#questions)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

~ Scenario ~
You are working as a software developer for a company that manages a large inventory of products. The inventory system must account for both physical items, like electronics and apparel, and digital products, such as e-books and software licenses. Due to the complexity of managing different product types, your team is shifting toward an object-oriented design that will simplify the codebase and make it easier to extend in the future.

Your supervisor has tasked you with building a prototype for an inventory tracker. This prototype should distinguish between physical and digital products, handle tax calculations based on product type, and manage the inventory in a structured way. You will leverage TypeScript and object-oriented programming to create reusable, scalable code and meet the team’s standards for type safety and maintainability.

To further improve this system, you will also develop a modular structure that separates concerns, making it easier to maintain and add features down the line. Once completed, this prototype will form the basis of the company’s inventory management application.

### The challenge

Create a simple object-oriented inventory tracker using TypeScript. The tracker will distinguish between PhysicalProduct and DigitalProduct, calculate applicable taxes, and manage inventory using modules. This lab will reinforce the key object-oriented programming concepts learned in the last lesson, including inheritance, encapsulation, abstraction, and polymorphism, while using TypeScript features such as type annotations and interfaces.

### Screenshot

### Links

- Assignment URL: https://ps-lms.vercel.app/curriculum/se/413/lab-1
- Live Site URL: https://github.com/agross705/Lab-6.1.git

## My process

I started by planning a clear project structure that separates concerns between models, services, and utilities. After researching the DummyJSON Products API, I created TypeScript interfaces to strongly type API responses before implementing the core logic. I built a Product class to encapsulate pricing behavior and used utility modules. API interactions were handled with async/await and wrapped in try/catch blocks using a custom error handler. Finally, I tied everything together in the main entry file, where product data is fetched, transformed into Product instances, and displayed.

### Questions

1. How does TypeScript enforce type safety in this object-oriented program?
- TypeScript enforces type safety by requiring explicit types for variables, function parameters, return values, and class properties. Interfaces define the exact structure of API responses, allowing the compiler to catch mismatched or missing data at compile time rather than runtime. This reduces bugs and improves code reliability.

2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
- Inheritance allows shared logic (such as pricing, discounts, and display methods) to live in a base Product class, while PhysicalProduct and DigitalProduct can extend it with their own specific behavior. This prevents duplicating common functionality and makes changes easier to apply across all product types.

3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
- Encapsulation ensures that internal product logic is controlled and accessed only through well-defined methods. Access modifiers prevent unintended modification of internal state, improve readability, and make the codebase easier to maintain by clearly communicating how data should be used.

4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
- Polymorphism allows different product types to share a common interface or base class while providing their own implementations of specific methods. A new SubscriptionProduct could override pricing or billing logic without changing existing code, enabling easy extension while following the open/closed principle.

### What I learned

This project strengthened my understanding of how TypeScript enhances JavaScript through static typing and interfaces. I gained more confidence using object-oriented principles such as encapsulation and method abstraction, as well as handling asynchronous operations with proper error management. I also learned how separating API data models from domain models leads to cleaner, more maintainable code.

### Continued development

- Implement pagination and filtering for API results
- Add unit tests for utility functions
- Expand the application with additional product types and pricing rules

### Useful resources

- MDN | https://developer.mozilla.org/en-US/
- TypeScript Classes Documentation | https://www.typescriptlang.org/docs/handbook/2/classes.html
- JavaScript.info Classes | https://javascript.info/class
- TypeScript Modules | https://www.typescriptlang.org/docs/handbook/modules.html
- Google | https://www.google.com

## Author

agross705

## Acknowledgments

Phillip Thapa, Sekouba Camara, Jayanthi Balasubramani, Rita Rani Nayak
