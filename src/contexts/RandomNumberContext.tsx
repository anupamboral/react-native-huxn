import React, { createContext, ReactNode, useState } from "react";

interface RandomNumberContextType {
  num: number[];
  addNumber: (n: number) => void;
}

interface NumberProviderProps {
  children: ReactNode;
}

const RandomNumberContext = createContext<RandomNumberContextType | undefined>(
  undefined,
);

const NumberProvider: React.FC<NumberProviderProps> = ({ children }) => {
  const [num, setNum] = useState([]);

  const addNumber = (n: number) => {
    setNum((prevNum) => [...prevNum, n]);
  };

  return (
    <RandomNumberContext.Provider value={{ num, addNumber }}>
      {children}
    </RandomNumberContext.Provider>
  );
};

export {RandomNumberContext, NumberProvider}