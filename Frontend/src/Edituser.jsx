import { useState,useEffect} from "react"
import './Edituser.css';
const Edituser = (props)=>{
    const[editread,seteditread]=useState(props.editreader2)
    const handleInput=(event)=>{
        const{name,value}=event.target 
        seteditread({...editread,[name]:value})
    }
    useEffect(()=>{
        seteditread(props.editreader2)
    },[props]) 

    return(
        <div className="Edituser-outerlayer">
            <form className="Edituser-form"  onSubmit={
                event=>{
                    event.preventDefault()
                    if(!editread.author || !editread.bookname || !editread.stock || !editread.price)return;
                    props.updatereader(editread.id,editread)
                    }
            }>
                
                <label className="Edituser-label">author:</label>
                <input  className="Edituser-input" type="text" name="author" onChange={handleInput} value={editread.author}/><br/>
                <label  className="Edituser-label">bookname:</label>
                <input  className="Edituser-input" type="text"name="bookname" onChange={handleInput}  value={editread.bookname}/><br/>
                <label  className="Edituser-label">stock:</label>
                <input  className="Edituser-input" type="number" name="stock" onChange={handleInput} value={editread.stock}/><br/>
                <label  className="Edituser-label">price:</label>
                <input  className="Edituser-input"type="number" name="price" onChange={handleInput}  value={editread.price}/><br/>
                <button className="Edituser-button"type="submit">Edit reader </button>
                <button  className="Edituser-button" type="submit" onClick={()=>props.editrow(false)}>Clear all</button>
           
            </form>
        </div>
    )
}
export default Edituser