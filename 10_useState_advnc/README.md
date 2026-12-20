# Advanced React State: Interview Questions

## 1. When should you use a functional state updater?

Use a functional updater when the next state depends on the previous state. React supplies the latest state value to the updater, avoiding reliance on a potentially stale value from a render.

## 2. How should objects and arrays in state be updated?

Treat state objects and arrays as immutable: create a new object or array that includes the intended changes, then pass it to the setter. This preserves predictable change detection and rendering.

## 3. What is state batching?

State batching groups multiple state updates so React can process them together and avoid unnecessary renders. React batches updates in many common event and asynchronous contexts.
