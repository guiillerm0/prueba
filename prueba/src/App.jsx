import React from "react";
import Counter from "./components/Counter";
import { CounterProvider } from "./context/CounterContext";

export default function App(){

  return(
    <CounterProvider>
      <Counter/>
    </CounterProvider>
  );

}