import React from "react";

const Boton = ({label, onClick}) => {
    return (
        <button className="boton" onClick={onClick}>{label}</button>
    )
}

export default Boton