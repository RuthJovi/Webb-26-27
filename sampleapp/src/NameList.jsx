import React from 'react'

function NameList({name, age, img_url}){
    return(
        <>
            <div className='name-card'> 
                <h3>Name: {name}</h3>
                <p>Age: {age}</p>
                <div>
                </div>
                <img src={img_url} alt="image" />
                <Buttons name1="Button 1" name2="Button 2"></Buttons>

            </div>
        
        </>
    )
}
export default NameList