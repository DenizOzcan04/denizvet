import React, { createContext, useState } from 'react';

// Context'i oluşturuyoruz
const MyContext = createContext();

export function MyContextProvider({ children }) {
  const [state, setState] = useState('initialState'); // Başlangıç state'i

  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
}

export default MyContext;
    