import React from "react";

const Input = (props) => {

    return (
        <div>
            <input className="w-full ps-2 ring-2 ring-gray-300 focus:border-0 focus:outline-0 focus:ring-blue-500 rounded-sm py-2" {...props} />
        </div>
    )

}

export default Input