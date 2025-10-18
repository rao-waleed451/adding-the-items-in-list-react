import { useState } from "react";
import Item from "./item"
export default function Packinglist({items,onhandleDelete,onhandlecheckbox,onhandledeleteitems}) {
  let [sortBy,setsortBy]=useState("input");
  let changedItems;
 
     if(sortBy==="input")   changedItems=items ;
     if(sortBy==="description") changedItems= items.slice().sort((a,b)=>a.description.localeCompare(b.description))
     if(sortBy==="packed") changedItems= items.slice().sort((a,b)=> Number(a.packed)-Number(b.packed))

    
      
  return (
    <div className="packing">
      <ul>
        {changedItems.map((item)=>  <Item key={item.id} item={item} onhandleDelete={onhandleDelete} onhandlecheckbox={onhandlecheckbox} />)}
      </ul>
      <div style={{display:"flex",justifyItems:"center",alignItems:"center",gap:"12px"}}>
        <select value={sortBy} onChange={(e)=> setsortBy(e.target.value)}>
          <option value="input">Select by Input</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>

        <button onClick={()=> onhandledeleteitems()}>Delete List</button>
      </div>
    </div>
  );
}
