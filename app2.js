function Validar(){
    let nombre = document.getElementById("Nombre");
    let ap = document.getElementById("Appellido");
    let Co = document.getElementById("Correo");
    let DIh = document.getElementById("Direccion");
    let Tel = document.getElementById("Telefono");

    let msg = document.getElementById("msg")

    if(nombre.value == ""){
        nombre.focus();
         msg.innerHTML = "llena el campo";
        return false;
       
    }
    
    if(ap.value == ""){
        ap.focus();
        msg.innerHTML = "campo appelido vacio"
        return false;
    }

    if(Co.value == ""){
           Co.focus();
           msg.innerHTML = "correo vacio"
           return false;
    }
    
    if(DIh.value == ""){
        DIh.focus();
        msg.innerHTML = "Dirreccion vacia"
        return false;
    }

    if(Tel.value == ""){
        Tel.focus();
        msg.innerHTML ="Campo telefono vacio"
        return false;
    }
}