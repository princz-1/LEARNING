# React Props: Interview Questions

## 1. What are props in React?

Props are read-only inputs passed from a parent component to a child component. They let components receive data and configuration from outside themselves.

## 2. Why should a component treat props as immutable?

Props belong to the parent that passes them in. A child should not change them directly; it should request changes through callbacks or use its own state when appropriate.

## 3. How are props different from state?

Props are supplied by a parent, while state is managed by the component that owns it. Both can affect rendering, but state changes are made by the owning component.
