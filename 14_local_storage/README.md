# Browser Local Storage: Interview Questions

## 1. What is localStorage?

`localStorage` is a browser storage API that stores string key-value pairs for an origin. Its data generally remains available across browser sessions until it is cleared.

## 2. How does localStorage differ from sessionStorage?

Both store string values in the browser, but `localStorage` persists across browser sessions while `sessionStorage` is limited to a page session, typically a browser tab.

## 3. What data should not be stored in localStorage?

Sensitive data such as passwords, access tokens, or confidential personal information should not be stored there. Scripts running in the same origin can access it, so it is not a secure secrets store.
