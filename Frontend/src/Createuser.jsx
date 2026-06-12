import { useState } from "react"
import './Createuser.css';
const Createruser=(props)=>{
    const initalstateform={id:null,author:"",bookname:"",stock:"",price:""}
    const[readerone,setreaderone]=useState(initalstateform)

    const handleInput =(event)=>{
        const{name,value}=event.target 
        setreaderone({...readerone,[name]:value})
    }
    const handleSubmit=(event)=>{
        event.preventDefault()
        if(!readerone.author || !readerone.bookname || !readerone.stock || !readerone.price)return;
        props.visitor2(readerone)
        setreaderone(initalstateform)


    }
    return(
        <div className="createtable-outer">
            <form class="Createtable-form-design">
                <label class="createuser-design" >author:</label> 
                <input class="createuser-input" type="text" name="author" onChange={handleInput} value={readerone.author}/><br/>
                <label class="createuser-design">bookname:</label>
                <input  class="createuser-input" type="text"name="bookname" onChange={handleInput}  value={readerone.bookname}/><br/>
                <label class="createuser-design">stock:</label>
                <input  class="createuser-input"type="number" name="stock" onChange={handleInput} value={readerone.stock}/><br/>
                <label class="createuser-design">price:</label>
                <input  class="createuser-input"type="number" name="price"  onChange={handleInput} value={readerone.price}/><br/>
                <button  className="createruser-button" onClick={handleSubmit}>Add new reader</button>
            </form>
        </div>
    )
}
export default Createruser