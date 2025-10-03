let errormi = false;
let errorma = false;
let errornu = false;
let errorsi = false;
obtienePassword = function () {
     let password = recuperarTexto("txtPassword");
     let codigoAscii;
     let chara = "";
     let chara1 = false;
     let largo = password.length;
     console.log(largo);
     if (largo == 0) {
          mostrarTexto("lblclave", "Campo Obligatorio, presione F5");
     }
     if (largo <9 || largo>16) {
          mostrarTexto("lblclave", "ERROR EN LONGITUD DEL PASSWORD, presione F5");
     }
     // bloque encontrar minuscula
     for (let i = 0; i < largo; i++) {
          chara = password.charAt(i);
          codigoAscii = parseInt(password.charCodeAt(i));
          chara1 = valeMinu(codigoAscii);
          console.log(i, codigoAscii, errormi, chara);
     }

     if (errormi == false) {
          mostrarTexto("emimi", "Le falta al menos una minuscula")
     }
     // bloque encontrar mayusula
     for (let i = 0; i < largo; i++) {
          chara = password.charAt(i);
          codigoAscii = parseInt(password.charCodeAt(i));
          chara1 = valeMinu1(codigoAscii);
     }

     if (errorma == false) {
          mostrarTexto("emima", "Le falta al menos una MAYUSCULA")
     }
     // bloque encontrar numero
     for (let i = 0; i < largo; i++) {
          chara = password.charAt(i);
          codigoAscii = parseInt(password.charCodeAt(i));
          chara1 = valeMinu2(codigoAscii);
     }

     if (errornu == false) {
          mostrarTexto("eminu", "Le falta al menos un NUMERO")
     }
     // bloque encontrar signo
     for (let i = 0; i < largo; i++) {
          chara = password.charAt(i);
          codigoAscii = parseInt(password.charCodeAt(i));
          chara1 = valeMinu3(codigoAscii);
     }

     if (errorsi == false) {
          mostrarTexto("emisi", "Le falta al menos un SIGNO * _")
     }
     if(errormi==true && errorma==true && errornu==true && errorsi==true ){
            mostrarTexto("lblclave", " PASSWORD CORRECTO SIGO PROCESANDO");
     }else{
           mostrarTexto("lblclave", " PASSWORD INCORRECTO ");
     }
}

