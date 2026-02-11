import React, { use } from "react";
import {useEffect, useState} from "react";
import Display from "./Display";
import Controls from "./Controls"

export default function Counter(){

    const [contador, setContador] = useState(() =>{
        
        const guardado = localStorage.getItem("contador");
        return guardado ? JSON.parse(guardado) : 0;

    });

    useEffect(() => {
        localStorage.setItem("contador", JSON.stringify(contador));
    }, [contador])

    function incrementar(){
        setContador(prev => prev + 1);
    }
    function decrementar(){
        setContador(prev => prev - 1);
    }
    function reset(){
        setContador(0);
    }


    return(
        <>
            <h1>Contador</h1>
            <Display />
            <Controls />
        </>
    );

}