import React from "react";
import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

export default function Controls(){

    const {incrementar, decrementar, reset} = useContext(CounterContext);

    return(
        <>
        <button onClick={incrementar}>Incrementar</button>
        <button onClick={decrementar}>Decrementar</button>
        <button onClick={reset}>Reset</button>
        </>
    )

}