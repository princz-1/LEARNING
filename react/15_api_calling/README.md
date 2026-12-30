# API Requests: Interview Questions

## 1. What is an API?

An API is a defined interface that allows software systems to communicate. A web API commonly exposes resources or operations over HTTP.

## 2. What is the difference between GET and POST?

GET is used to retrieve a representation of a resource and should not change server state. POST submits data for processing, often to create a resource or trigger an operation.

## 3. How should an application handle a failed API request?

It should detect transport and HTTP errors, present an appropriate user-facing message, and provide recovery where possible. It should also account for loading states and avoid assuming every response succeeds.
