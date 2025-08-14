import React from "react";


const Scroll = (props) => {
    return (
        <div style={{overflow:'scroll', borderTop:'2px Solid black', height:'800px' }}>
            {props.children}
        </div>
    )
}

export default Scroll