// App-wide context. The provider lives in app/_layout.jsx so every screen can
// read the same state without prop drilling.
//
// To add another context, copy this file:
//   1. createContext(null)
//   2. export a use*Context() hook that throws when the provider is missing
//   3. wrap the Stack in app/_layout.jsx with <YourContext.Provider value={...}>

import { createContext, useContext } from 'react';

export const AppContext = createContext(null);

export function useAppContext() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useAppContext must be used inside an AppContext.Provider');
    return ctx;
}
