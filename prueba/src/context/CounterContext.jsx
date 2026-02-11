import {createContext, useState} from "react";

export const CounterContext = createContext();

export function CounterProvider({children}) {
    const [contador, setContador] = useState(0);

    function incrementar(){
        setContador(prev => prev + 1);
    }
    function decrementar(){
        setContador(prev => prev - 1);
    }
    function reset(){
        setContador(0);
    }

    return (
        <CounterContext.Provider
            value={{contador, incrementar, decrementar, reset}}
            >
                {children}
            </CounterContext.Provider>
    );
}