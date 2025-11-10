Changes made to make this compatible with React 18

1. Use `Context.Provider` instead of `Context`
2. Replace `use` with `useContext` for reading value of a context
3. Remove ViewTransition component
4. Remove usages of `useOptimistic`
5. Remove usages of `addTransitionType`
6. Actions can't be async in React 18