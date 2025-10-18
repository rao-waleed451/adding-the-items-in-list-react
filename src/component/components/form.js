import { useState } from "react"

export default function Form({onaddItems}) {
   
   let [description,setdescription]=useState("")
   let [quantity,setQuantity]=useState(1)

  
   
 function handleSubmit(e){
  e.preventDefault()
  if(!description) return
      let newItem={description,quantity,packed:false,id:Date.now()}
    
      onaddItems(newItem)
      setdescription("");
      setQuantity(1)
  }

  return (
    <form onSubmit={(e)=> handleSubmit(e)}>
      <p>what do you need for your trip</p>
      <select value={quantity} onChange={(e)=> setQuantity(e.target.value)}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}{" "}
          </option>
        ))}
      </select>
      <input type="text" placeholder="item..." value={description}  onChange={(e)=> setdescription(e.target.value)}></input>
      <button>Add</button>
    </form>
  );
}
