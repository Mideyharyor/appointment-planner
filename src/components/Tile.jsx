import React from "react";

function Tile({name, description}){
    return(
        <div className="tile-container">
            <p className="tile-title">{name}</p>
            {Object.values(description).map(item => {
                return <p className="tile">{item}</p>
            })}
        </div>
    )
}

export default Tile;