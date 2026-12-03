import { useState } from 'react'

function NameInput(){
    const [name, setName] = useState('')
    return(

        <>
        <label htmlFor="">Write your name</label>
        <input type="text" name="name-input" onChange={(e) => setName(e.target.value)}/> 
        <p>Hello {name}</p>
        </>
    )
}
export default NameInput;
