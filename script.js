const theme = document.getElementById("mode");
 function changeTheme(){

    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";

 }

 theme.addEventListener("click", changeTheme);
