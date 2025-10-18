export default function Item({item,onhandleDelete,onhandlecheckbox}){
return (
    <>
    <li>   
        <input type="checkbox" onChange={()=> onhandlecheckbox(item.id)}></input>
          <span>{item.quantity}</span>
          <span style={item.packed?{textDecoration:"line-through"}:{}}>{item.description}</span>
          <button onClick={()=>{onhandleDelete(item.id)}}>❌</button>
        </li>
    </>
)
}