1. map
2. Filter
3. Spread Operator
4. Closures, Stale closures in react
5. State Updates in react

## Employee Directory Management

1. Understand the problem
2. Plan the Implementation

Fetch employee data and store it in state

Display employee details for each employee - Few fields are derived based on employee ID response data

Show Employee Count

Search employees by employee name

Filter by department

Sort employees by name & salary

Reset Filters

Loading, Error & Empty States

## Things to learn

1. Investigate how to maintain a stable function reference or define the fetching logic in the appropriate scope.inside useEffect
   Concept: useCallback, useEffect dependencies and function references.

2. Concept: Referential equality and memoization. usememo. referential equality problem.
3. Why does accessing a let variable before initialization produce a ReferenceError?

# THeory

## Things Learned Javascript

- let, var, const
- Hoisting
- Scope - Block Scope, Global Scope, Functional Scope
- Data Types
- Parameters are variables in the function definition. Arguments are the actual values passed when calling the function.
- Functions
- Closures - Still need to learn more
- Array Methods
- Objects
- Destructuring
- Spread and Rest operators
  - One important detail: spread creates a shallow copy, not a deep copy. Nested objects can still share reference

## Things Learned React

- Components, JSX,
- Props (Parent to child),callback props (child to parent)
- State, Functional state updates
  - Key interview takeaway: Use functional state updates when your next state depends on the previous state, especially when multiple updates are queued. how functional state updates are queued and processed sequentially.
- Both props and state changes can cause components to render again.
- lifting state up.

## Things Learned Zustand, React Query
