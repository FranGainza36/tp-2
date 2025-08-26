//1- Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.
/* let edad = +prompt("Ingrese su edad")

if (isNaN(edad)){
    document.write("Por favor ingrese un numero valido")
} else if (edad >= 18){
    document.write("usted tiene" + edad + "años, puede conducir")
} else {
    document.write("Usted no puede conducir ")
}
 */
//2- Escribir un programa que solicite una nota (número) de 0  a 10. Luego mostrar la calificación en un alert según los siguientes rangos de nota:

/* 0-2: Muy deficiente
3-4: Insuficiente
5-6: Suficiente
7: Bien
8-9: Notable
10: Sobresaliente */

//Si ingreso un número que no esté dentro del rango de 0 a 10 mostrar un mensaje de “número erróneo”. Si el número ingresado no es válido mostrar el mensaje “Introduce un número válido”.
/* let nota = +prompt("Ingrese una nota")

if (isNaN(nota)){

    alert("Por favor introducir un numero valido")

} else if (nota > 10 || nota < 0){

    alert("Numero erroneo")

} else if (nota === 10){

    alert("Sobresaliente")

} else if (nota >= 8 && nota <= 9){

    alert("Notable")

} else if (nota === 7){

    alert("Bien")

} else if (nota >= 5 && nota <= 6){

    alert("Suficiente")

} else if (nota >= 3 && nota <= 4){

    alert("Insuficiente")

} else {

    alert("Muy deficiente")
} */
//3- Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión -.
/* let textos = [];

while (true) {
  let entrada = prompt("Escribe un texto o Cancelar para salir:");

  if (entrada === null) {
    break;
  }
  textos.push(entrada);
}

document.write(textos.join("-")); */

//4- Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert» y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.

/* let suma = 0;

while(true){
    let numerouserd = prompt("ingrese un numero");
    if(numerouserd === null){
    break;
    }
    
    if(isNaN(numerouserd)){ 
        alert("esta caracteristica no es un numero");
    } else{
        suma += +numerouserd;
    }
} 

document.write("La suma total es: " + suma) */
//5- Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).

//El algoritmo para calcular la letra del dni es el siguiente :

//El número debe ser entre 0 y 99999999
//Debemos calcular el resto de la división entera entre el número y el número 23.
//Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes:  (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
//Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
//Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».

/* let imput = +prompt("ingrese un número de 0 a 99999999 (cancelar para salir)");

while(imput !== null){
    const dni = +imput;
    if(!isNaN(dni) && dni >= 0 && dni <= 99999999){
        const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
        const letra = letras.charAt(dni % 23);
        alert(`La letra segun dni ingresado es: ${letra}`);
    } else{
        alert("numero invalido. Debe ingresar un valor valido y que este entre los rangos mencionados");
    }
    imput = prompt("ingrese un nuevo DNI (cancelar para salir)");

    document.write("Fin del programa");
}
 */

//6- Realiza un script que escriba una pirámide del 1 al 30 de la siguiente forma :

//1
//22
//333
//4444
//55555
//666666

/* for(let i = 1; i <= 30; i++){
    let num = i.toString().repeat(i);

    document.write(num + "<br>");
}
 */

//7- Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

//303030303030303030303030303030303030303030303030303030303030
//2929292929292929292929292929292929292929292929292929292929
//28282828282828282828282828282828282828282828282828282828
//…..
//333
//22
//1

/* let numero = +prompt("escribe un numero del 1 al 50");

for(let i = 50; i >= 1; i--){
    if(numero >= 50){
        alert("tiene que ser menor a 50")
        break;
    }
    document.write(i++)
} */

//8- Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 

//1
//12
//123
//1234
//12345
//123456
//……

/* let numero = +prompt("Ingrese un número menor a 50");

if (numero >= 50) {
    alert("El número tiene que ser menor a 50");
} else {
    for (let fila = 1; fila <= numero; fila++){
        let linea = "";

        for (let col = 1; col <= fila; col++){
            linea += col;
        }
        document.write(linea + "<br>")
    }
} */

//9- Crea un script que escriba los números del 1 al 500, que indique cuáles son múltiplos de 4 y de 9 y que cada 5 líneas muestre una línea horizontal. Por ejemplo :

//1
//2
//3
//4 (Múltiplo de 4)
//5-
//————————————————————-

//6
//7
//8 (Múltiplo de 4)
//9 (Múltiplo de 9)
//10

/* for (let i = 1; i <= 500; i++){
     if(i % 4 === 0){
        document.write(`<p>${i} (es multiplo de 4)</p>`);
    } else if(i % 9 === 0){
        document.write(`<p>${i} (es multiplo de 9)</p>`);
    }

    if(i % 5 === 0){
        document.write(`<p>${i}</p>`);
        document.write(`<p>---------------------</p>`);
    } else{
        document.write(`<p>${i}</p>`);
    }
} */
   
//10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

/* const filas = parseInt(prompt("ingrese el numero de filas"));
const columnas = parseInt(prompt("ingrese el numero de columnas"));

let total = filas * columnas;

document.write("<table border>");

for(let indiceFila = 0; indiceFila < filas; indiceFila++){
    document.write("<tr>");

    for(let indiceColumna = 0; indiceColumna < columnas; indiceColumna++){

        document.writeln("<td>" + total + "</td>");
        total--;   
    }
    document.write("</tr>")
}

document.write("</table>") */

//11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *

/* let nombre = prompt("ingrese el primer nombre").toUpperCase();
let edad = +prompt(`ingrese la edad de ${nombre}`);

let nombre2 = prompt("ingrese el segundo nombre").toUpperCase();
let edad2 = +prompt(`ingrese la edad de ${nombre2}`);

let nombre3 = prompt("ingrese el tercer nombre").toUpperCase();
let edad3 = +prompt(`ingrese la edad de ${nombre3}`);

if(edad > edad2 && edad > edad3){
    document.write(`la edad de ${nombre} es mayor`);
} else if(edad2 > edad && edad2 > edad3){
    document.write(`la edad de ${nombre2} es mayor`);
} else if(edad3 > edad && edad3 > edad2){
    document.write(`la edad de ${nombre3} es mayor`);
} else{
    document.write(`la edad de los tres son iguales`);
} */


//12- Realiza un script que genere un número aleatorio entre 1 y 99

/* let numero = Math.floor(Math.random() * (99 - 1 + 1)) + 1;

document.write("Número aleatorio generado: " + numero);
 */
//13- Realiza un script que pida un texto y lo muestre en mayúsculas.

/* let texto = prompt("Escribe un texto").toUpperCase();

document.write(texto);
 */

//14- Realiza un script que pida una cadena de texto y lo muestre poniendo el signo – entre cada carácter sin usar el método replace. Por ejemplo, si tecleo “hola qué tal”, deberá salir “h-o-l-a- -q-u-e- -t-a-l”.

/* let texto = prompt("Escriba un texto");
let letra = "";

if(!isNaN(texto)){
    alert("tienes que ingresar palabras");
}

for(let i = 0; i < texto.length; i++){
    letra += texto [i];

    if(i < texto.length - 1){
        letra += "-";
    }
}

document.write(letra); */

//15- Realiza un script que cuente el número de vocales que tiene un texto.

/* let texto = prompt("Escriba un texto").toLowerCase();
let vocal = 0;

for(let i = 0; i < texto.length; i++){
    let letra = texto[i];

    if(letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u"){
        vocal++;
    }
} 

document.write(`El texto ${texto} tiene ${vocal} vocales.`)
 */

//16- Realiza un script que pida una cadena de texto y la devuelva al revés. Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.

/* let texto = prompt("Ingrese el texto");
let texReverse = "";

for(let i = texto.length -1; i >= 0; i--){

    texReverse += texto[i];

}

document.write(`El texto invertido es: ${texReverse}`); */

//17- Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.

/* let texto = prompt("Ingrese el texto");
let vocal = "";
let i;

for(i = 0; i < texto.length; i++){
    vocal = texto[i];
    if ("aeiouAEIOU".includes(texto[i])) {
    vocal = texto[i];
    break; 
    }
} 
document.write(`la posicion de la primera vocal es ${vocal} y esta es la posicion ${i}`); */