
function LoginForm(){
    return (
    <>
        <div className="column-container">
            <h1>Logga in</h1><br /><br />
            <form name="login_form">
                <label htmlFor="username">Användarnamn:</label>
                <input type="text" name="username" id="username" /><br /><br />
                <label htmlFor="password">Lösenord:</label>
                <input type="text" name="password" id="password" /><br /><br />
                <input className="confirm-btn" type="button" value="Logga in"/>
                <input className="reset-btn" type="button" value="Rensa"/>
            </form>
        </div>
    </>

    )
}
export default LoginForm