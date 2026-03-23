import React from "react";

const Input = ({placeholder, value, onChange, type}) => {
    return (
        <div className="divinput">
            <input type={type} placeholder={placeholder} value={value} onChange={onChange}/>
        </div>
    )
}

export default Input