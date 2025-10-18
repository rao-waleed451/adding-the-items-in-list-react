import "./index.css";
import Logo from "./component/components/logo";
import Form from "./component/components/form";
import Packinglist from "./component/components/packinglist";
import { useState } from "react";
import Stat from "./component/components/stat";
export default function App() {

   let [items,setItems]=useState([])

   function handleDeletelist(){
    let confirmed=window.confirm("are you sure you want to delete the list")
    if(confirmed) setItems([])
   }

   function addItems(item){
      setItems((items)=>[...items,item])
      console.log(items)
     
   }

   function handleDelete(id){
    setItems((items)=>items.filter((item)=> item.id!==id))
   }

   function handlecheckBox(id){
       setItems((items)=>items.map((item)=> item.id===id?{...item,packed:!item.packed}:item))
   }
  return (
    <div className="App">
      <Logo />
      <Form onaddItems={addItems} />
      <Packinglist items={items} onhandleDelete={handleDelete} onhandlecheckbox={handlecheckBox} onhandledeleteitems={handleDeletelist}/>
      <Stat items={items}/>
    </div>
  );
}
