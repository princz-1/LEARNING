# React Context API: Interview Questions

## 1. What problem does the Context API solve?

Context lets a component make a value available to a subtree without passing it through every intermediate component as props. It is useful for data shared across many levels.

## 2. When should Context be used?

Context is appropriate for values needed by many components, such as a theme or locale. For data used by only a small part of a tree, ordinary props are often simpler and more explicit.

## 3. What causes context consumers to re-render?

Consumers can re-render when the value provided by their nearest matching provider changes. Keeping provider values stable when appropriate can avoid updates that are not needed.
