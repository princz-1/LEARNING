# React useEffect: Interview Questions

## 1. What is the purpose of the useEffect Hook?

`useEffect` synchronizes a component with external systems after rendering, such as subscriptions, timers, or browser APIs. It is not needed for calculations that can be done during rendering.

## 2. What does the dependency array control?

The dependency array tells React which reactive values an effect uses. React compares those values between renders to determine when the effect should run again.

## 3. What is an effect cleanup function?

A cleanup function reverses or releases work started by an effect, such as removing a subscription or clearing a timer. React runs it before the effect is repeated and when the component unmounts.
