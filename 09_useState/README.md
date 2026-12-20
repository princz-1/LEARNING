# React useState: Interview Questions

## 1. What is the purpose of the useState Hook?

`useState` lets a functional component retain data between renders. Updating that state schedules a render so the UI can reflect the new value.

## 2. Why should state not be mutated directly?

React relies on state updates to determine when the UI may need rendering. Direct mutation can bypass that update process and lead to stale or inconsistent output.

## 3. What does a state setter return or do?

The setter requests a state update and causes React to render with the updated state. The update may be scheduled rather than applied immediately in the current statement.
