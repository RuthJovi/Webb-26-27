function checkLogin(){
    if(sessionStorage.getItem("loggedAccount") != null){
        window.location.href = "studentpage.html";
        console.log("redirecting to studentpage.html");
    }
}


function login(){
    let loginUser = login_form.username.value;
    let loginPassword = login_form.password.value;
    if(checkUser(loginUser)){
        alert('Användarnamnet finns inte, skapa ett konto först');
    }
    
    if(!checkUser(loginUser)){
        for(let account of accounts){
            if(account.username == loginUser && account.password == loginPassword){
                sessionStorage.setItem("loggedAccount", JSON.stringify(account));
                alert('Välkommen ' + account.full_name + "!");
                window.location.href = "studentpage.html";
                return;
            }
        }
        alert('Ogiltigt användarnamn eller lösenord');
    }
}

function logout(){
    sessionStorage.removeItem("loggedAccount");
    window.location.href = "login.html";
}

// student page
document.getElementById("welcome-text").innerHTML = "Välkommen " + JSON.parse(sessionStorage.getItem("loggedAccount")).full_name + "!";