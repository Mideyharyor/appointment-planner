import React from "react";
import Tile from "./Tile";

function TileList({contacts}){
    return(
        <div>
            {contacts.map((contact, index) => {
                const { name, ...rest} = contact;
                return <Tile key={index} name={name} description={rest}/>
            })}
        </div>
    )
}

export default TileList;