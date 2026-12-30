# Two-Way Binding: Interview Questions

## 1. What is two-way data binding?

Two-way data binding keeps a UI control's displayed value and application data synchronized: changes in the UI update the data, and changes in the data update the UI.

## 2. How does React handle form values?

React commonly uses controlled components, where the component's state is the source of truth for a form value. Event handlers update that state when the user types or selects an option.

## 3. What is the difference between controlled and uncontrolled components?

A controlled component gets its current form value from React state. An uncontrolled component keeps its value in the DOM and is typically read through a ref when needed.
