export default function Stat({items}){
    let totalitems=items.length
    let packed=items.filter((item)=> item.packed).length
    let packedPercent= Math.round(packed/totalitems*100)
    if(totalitems===0) return   <em>
        <div className="stats">
            <p>You have no item in the list start adding items</p>
        </div>
    </em>
    return (
       <em>
         
        <div className="stats">
            <p>You have {totalitems} items on your list and you already packed {packed}({packedPercent}%)</p>
        </div>
       </em>
    )
}