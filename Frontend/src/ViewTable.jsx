// import './ViewTable.css';
const ViewTable = (props)=>{
    return(
        <>
            <div className="Viewtable-outerlayer">
        <table className="viewtable-design">
            <thead  className="viewtable-head">
                <tr >
                    <th  className="Viewtable-heading">Author</th>
                    <th className="Viewtable-heading">Bookname</th>
                    <th className="Viewtable-heading">stock</th>
                    <th className="Viewtable-heading">price</th>
                    <th className="Viewtable-heading">Actions</th>
                </tr>
            </thead>
            <tbody className="viewtable-body">
               
                {props.visitor1.length>0?(
                 props.visitor1.map((reader)=>( 
                    <tr key={reader.id}>
                    <td  className="Viewtable-data">{reader.author}</td>
                    <td className="Viewtable-data">{reader.bookname}</td>
                    <td className="Viewtable-data">{reader.stock}</td>
                    <td className="Viewtable-data">{reader.price}</td>
                    <td ><button onClick={()=>(props.visitor3(reader.id))}>Delete</button>
                    <button onClick={()=>(props.editrow(reader))}>Update</button></td>
                </tr>

                        ))
                    ):(
                        <p>no data</p>
                    )}
                    
            </tbody>
        </table>
            </div>

        </>
    )
}
export default ViewTable