//Nombre y Apellido: Juan Manuel Trus
//Curso: 6°B
//Grupo 604
//Taller de Programacion III
//Departamento de Informatica - EESTn°1 - Raul Scalabrini Ortiz

// Trabajo Practico N°2

// No cambies los nombres de las funciones.

function obtenerMayor(x, y) {
  if(x>y){
    return (x)
  }else{
    return (y)
  }
}

function saludo(idioma) {
  if (idioma === "aleman") {
    return "Guten Tag!";
  } else if (idioma === "mandarin") {
    return "Ni Hao!";
  } else if (idioma === "ingles") {
    return "Hello!";
  } else {
    return "Hola!";
  }
}


function esDiezOCinco(numero) {
  if(numero === 10 ){
    return(true);
  }else if(numero === 5){
    return(true);
  }else{
    return(false)
  }
} 

function estaEnRango(numero) {
if(numero >20 && numero <50){
    return(true);
}else{
    return(false);
}
}

function esEntero(numero) {
  if (numero === Math.floor(numero)) {
    return true;
  } else {
    return false;
  }
}


function fizzBuzz(numero) {
  if (numero % 3 === 0 && numero % 5 === 0) {
    return "fizzbuzz";
  } else if (numero % 3 === 0) {
    return "fizz";
  } else if (numero % 5 === 0) {
    return "buzz";
  } else {
    return numero;
  }
}


function esPrimo(numero) {
  if (numero < 2) {
    return false; 
  }

  for (let i = 2; i <= Math.sqrt(numero); i++) {
    if (numero % i === 0) {
      return false; 
    }
  }

  return true; 
}




// No modificar nada debajo de esta línea
// --------------------------------

module.exports = {
  obtenerMayor,
  saludo,
  esDiezOCinco,
  estaEnRango,
  esEntero,
  fizzBuzz,
  esPrimo
};