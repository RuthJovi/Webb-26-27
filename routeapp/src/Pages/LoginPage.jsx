import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const navigate = useNavigate();

    function checkLogin(){
        if(username === '1' && password === '1'){
            navigate('/home')
        }
        else {
            setMessage('Incorrect username or password')
        }
    }

    return(
        <>
        <h1>Login Page</h1>
        <div>
            <label>Username: </label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
            <label>Password: </label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button onClick={checkLogin}>Login</button>
        {message && <p>{message}</p>}                           
        </>
    )

}

export default LoginPage
