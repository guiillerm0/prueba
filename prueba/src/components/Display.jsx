import React from "react";
import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function Display(){

    const {contador} = useContext(CounterContext);

    return(
        <h3 style={{color: 
            contador > 0    
            ? "green" :
            contador < 0
            ? "red" :
              "black"}}>
            {contador}</h3>
    )

}

export default Display;