//Ejercicio: contar caracteres de una frase publicitaria
function contarCaracteres(frase) {
    // Eliminar espacios en blanco al inicio y al final
    frase = frase.trim();
    // Contar el número de caracteres
    const numeroDeCaracteres = frase.length;
    return numeroDeCaracteres;
}
// Ejemplo de uso
const frasePublicitaria = "La tecnología avanza";
const totalCaracteres = contarCaracteres(frasePublicitaria);
console.log(`La frase publicitaria tiene ${totalCaracteres} caracteres.`);
// Salida esperada: La frase publicitaria tiene 20 caracteres.




//Ejercicio: Contar apariciones de una vocal en un título
function contarVocalEnTitulo(titulo, vocal) {
    // Convertir ambos a minúsculas para hacer la búsqueda insensible a mayúsculas
    titulo = titulo.toLowerCase();
    vocal = vocal.toLowerCase();
    let contador = 0;
    for (let i = 0; i < titulo.length; i++) {
        if (titulo[i] === vocal) {
            contador++;
        }   
    }
    return contador;
}                           
// Ejemplo de uso
const titulo = "Programación avanzada";
const vocalABuscar = "a";
const apariciones = contarVocalEnTitulo(titulo, vocalABuscar);
console.log(`La vocal "${vocalABuscar}" aparece ${apariciones} veces en el título.`);
// Salida esperada: La vocal "a" aparece 6 veces en el título.



//Ejercicio: Invertir un nombre de producto
function invertirNombreProducto(nombreProducto) {
    // Dividir el nombre en un array de caracteres, invertir el array y unirlo de nuevo
    const nombreInvertido = nombreProducto.split('').reverse().join('');
    return nombreInvertido;
}                           
// Ejemplo de uso
const nombreProducto = "Laptop";    
const nombreInvertido = invertirNombreProducto(nombreProducto);
console.log(`El nombre invertido del producto es: ${nombreInvertido}`);
// Salida esperada: El nombre invertido del producto es: potpaL




//Ejercicio: Comparar nombres de ciudades por longitud
function compararLongitudCiudades(ciudad1, ciudad2) {
    const longitudCiudad1 = ciudad1.length;
    const longitudCiudad2 = ciudad2.length;             
    if (longitudCiudad1 > longitudCiudad2) {
        return `${ciudad1} tiene un nombre más largo que ${ciudad2}.`;
    } else if (longitudCiudad1 < longitudCiudad2) {
        return `${ciudad2} tiene un nombre más largo que ${ciudad1}.`;
    } else {
        return `${ciudad1} y ${ciudad2} tienen nombres de la misma longitud.`;
    }   
}                       
// Ejemplo de uso
const ciudadA = "Milagro";
const ciudadB = "Guayaquil";
const resultadoComparacion = compararLongitudCiudades(ciudadA, ciudadB);
console.log(resultadoComparacion);
// Salida esperada: Guayaquil tiene un nombre más largo que Milagro




//Ejercicio:Obtener iniciales de un cargo profesional
function obtenerInicialesCargo(cargoProfesional) {
    // Dividir el cargo en palabras
    const palabras = cargoProfesional.split(' ');               
    let iniciales = ''; 
    for (let i = 0; i < palabras.length; i++) {
        // Tomar la primera letra de cada palabra y convertirla a mayúscula
        iniciales += palabras[i][0].toUpperCase();
    }
    return iniciales;
}
// Ejemplo de uso
const cargo = "Director General Académico";
const inicialesCargo = obtenerInicialesCargo(cargo);
console.log(`Las iniciales del cargo son: ${inicialesCargo}`);
// Salida esperada: Las iniciales del cargo son: DGA   




//Ejercicio:Contar caracteres de varias frases publicitarias,Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
function contarCaracteresFrases(frases) {
    const resultados = [];              
    for (let i = 0; i < frases.length; i++) {
        const frase = frases[i].trim();
        const numeroDeCaracteres = frase.length;
        resultados.push({ frase: frase, caracteres: numeroDeCaracteres });
    }   
    return resultados;
}
// Ejemplo de uso
const frasesPublicitarias = [
    "La tecnología avanza",       
    "Innovar para crecer",
    "Calidad garantizada"
];
const conteoFrases = contarCaracteresFrases(frasesPublicitarias);
for (let i = 0; i < conteoFrases.length; i++) {
    console.log(`La frase "${conteoFrases[i].frase}" tiene ${conteoFrases[i].caracteres} caracteres.`);
}
// Salida esperada:
// La frase "La tecnología avanza" tiene 20 caracteres.
// La frase "Innovar para crecer" tiene 19 caracteres.
// La frase "Calidad garantizada" tiene 19 caracteres.    




//Ejercicio:  Contar apariciones de una vocal en cada título, Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
function contarVocalEnTitulos(titulos, vocal) {
    const resultados = [];
    vocal = vocal.toLowerCase();
    for (let i = 0; i < titulos.length; i++) {
        const titulo = titulos[i].toLowerCase();
        let contador = 0;   
        for (let j = 0; j < titulo.length; j++) {
            if (titulo[j] === vocal) {
                contador++;
            }   
        }
        resultados.push({ titulo: titulos[i], apariciones: contador });
    }
    return resultados;
}
// Ejemplo de uso
const titulos = [
    "Programación avanzada",
    "Análisis de datos",    
    "Desarrollo web"
];
const vocalABuscarEnTitulos = "a";       
const conteoVocales = contarVocalEnTitulos(titulos, vocalABuscarEnTitulos);
for (let i = 0; i < conteoVocales.length; i++) {
    console.log(`La vocal "${vocalABuscar}" aparece ${conteoVocales[i].apariciones} veces en el título "${conteoVocales[i].titulo}".`);
}   
// Salida esperada:
// La vocal "a" aparece 6 veces en el título "Programación avanzada".
// La vocal "a" aparece 2 veces en el título "Análisis de datos".
// La vocal "a" aparece 1 veces en el título "Desarrollo web".    




//Ejercicio: Invertir los nombres de varios productos,Dado un arreglo con nombres de productos, mostrar cada uno invertido.
function invertirNombresProductos(nombresProductos) {
    const nombresInvertidos = [];
    for (let i = 0; i < nombresProductos.length; i++) {
        const nombreInvertido = nombresProductos[i].split('').reverse().join('');
        nombresInvertidos.push(nombreInvertido);
    }   
    return nombresInvertidos;
}
// Ejemplo de uso
const nombresProductos = [
    "Laptop",   
    "Celular",
    "Tablet"
];
const productosInvertidos = invertirNombresProductos(nombresProductos); 
for (let i = 0; i < productosInvertidos.length; i++) {
    console.log(`El nombre invertido del producto es: ${productosInvertidos[i]}`);
}
// Salida esperada:
// El nombre invertido del producto es: potpaL
// El nombre invertido del producto es: raluleC
// El nombre invertido del producto es: telbaT




//Ejercicio:  Comparar longitudes de nombres de ciudades,Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
function compararLongitudesNombresCiudades(nombresCiudades) {
    let ciudadMasLarga = nombresCiudades[0];
    for (let i = 1; i < nombresCiudades.length; i++) {
        if (nombresCiudades[i].length > ciudadMasLarga.length) {
            ciudadMasLarga = nombresCiudades[i];
        }
    }
    return ciudadMasLarga;
}
// Ejemplo de uso
const nombresCiudades = [  
    "Cuenca",
    "Guayaquil",
    "Quito"
];
const ciudadConNombreMasLargo = compararLongitudesNombresCiudades(nombresCiudades);
console.log(`La ciudad con el nombre más largo es: ${ciudadConNombreMasLargo}`);
// Salida esperada: La ciudad con el nombre más largo es: Guayaquil




//Ejercicio:btener iniciales de varios cargos profesionales,Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
function obtenerInicialesCargos(cargosProfesionales) {
    const inicialesCargos = [];
    for (let i = 0; i < cargosProfesionales.length; i++) {
        const palabras = cargosProfesionales[i].split(' ');
        let iniciales = ''; 
        for (let j = 0; j < palabras.length; j++) {
            iniciales += palabras[j][0].toUpperCase();
        }
        inicialesCargos.push(iniciales);
    }   
    return inicialesCargos;
}
// Ejemplo de uso
const cargosProfesionales = [
    "Director General Académico",
    "Jefe de Laboratorio",
    "Asistente Administrativo"
];
const inicialesDeCargos = obtenerInicialesCargos(cargosProfesionales);
for (let i = 0; i < inicialesDeCargos.length; i++) {
    console.log(`Las iniciales del cargo son: ${inicialesDeCargos[i]}`);
}
// Salida esperada:
// Las iniciales del cargo son: DGA
// Las iniciales del cargo son: JDL
// Las iniciales del cargo son: AA




//Ejercicio: Promedio de calificaciones mayores a 70,Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
function calcularPromedioCalificacionesMayoresA70(calificaciones) {
    let suma = 0;
    let contador = 0;   
    for (let i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i] >= 70) {
            suma += calificaciones[i];
            contador++;
        }   
    }
    const promedio = contador > 0 ? suma / contador : 0;
    return promedio;
}       
// Ejemplo de uso           
const calificacionesEstudiantes = [65, 80, 90, 50, 75];
const promedioCalificaciones = calcularPromedioCalificacionesMayoresA70(calificacionesEstudiantes);
console.log(`El promedio de las calificaciones mayores o iguales a 70 es: ${promedioCalificaciones}`);
// Salida esperada: El promedio de las calificaciones mayores o iguales a 70 es: 81.67  




//Ejercicio: Contar cuántos números negativos se ingresan, Ingresar n números y contar cuántos son negativos.
function contarNumerosNegativos(numeros) {
    let contadorNegativos = 0;  
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] < 0) {
            contadorNegativos++;
        }   
    }
    return contadorNegativos;
}       
// Ejemplo de uso   
const numerosIngresados = [3, -5, 0, 7, -1, -8];    
const totalNegativos = contarNumerosNegativos(numerosIngresados);
console.log(`El total de números negativos ingresados es: ${totalNegativos}`);
// Salida esperada: El total de números negativos ingresados es: 3  




//Ejercicio: Promedio de edades: mayores vs menores de edad, Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
function calcularPromediosEdades(edades) {
    let sumaMayores = 0;    
    let contadorMayores = 0;
    let sumaMenores = 0;    
    let contadorMenores = 0;    
    for (let i = 0; i < edades.length; i++) {
        if (edades[i] >= 18) {
            sumaMayores += edades[i];
            contadorMayores++;
        }   
        else {
            sumaMenores += edades[i];
            contadorMenores++;
        }           
    }
    const promedioMayores = contadorMayores > 0 ? sumaMayores / contadorMayores : 0;
    const promedioMenores = contadorMenores > 0 ? sumaMenores / contadorMenores : 0;    
    return { promedioMayores, promedioMenores };
}       
// Ejemplo de uso
const edadesGrupo = [17, 20, 35, 15, 18];   
const promediosEdades = calcularPromediosEdades(edadesGrupo);
console.log(`El promedio de edades de mayores de edad es: ${promediosEdades.promedioMayores}`);
console.log(`El promedio de edades de menores de edad es: ${promediosEdades.promedioMenores}`);
// Salida esperada: El promedio de edades de mayores de edad es: 24.33
// Salida esperada: El promedio de edades de menores de edad es: 16




//Ejercicio: Mostrar la tabla de multiplicar de un número,Dado un solo número, mostrar su tabla de multiplicar del 1 al 10. 
function mostrarTablaMultiplicar(numero) {
    const tabla = [];
    for (let i = 1; i <= 10; i++) {
        tabla.push(`${numero} x ${i} = ${numero * i}`);
    }
    return tabla;
}
// Ejemplo de uso
const numeroParaTabla = 4;    
const tablaDeMultiplicar = mostrarTablaMultiplicar(numeroParaTabla);
for (let i = 0; i < tablaDeMultiplicar.length; i++) {
    console.log(tablaDeMultiplicar[i]);
}       
// Salida esperada:
// 4 x 1 = 4
// 4 x 2 = 8
// 4 x 3 = 12  
// 4 x 4 = 16     
// 4 x 5 = 20
// 4 x 6 = 24
// 4 x 7 = 28
// 4 x 8 = 32
// 4 x 9 = 36
// 4 x 10 = 40




//Ejercicio: Promedio de números pares e impares,Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
function calcularPromediosParesImpares(numeros) {
    let sumaPares = 0;    
    let contadorPares = 0;
    let sumaImpares = 0;    
    let contadorImpares = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            sumaPares += numeros[i];
            contadorPares++;
        }   
        else {
            sumaImpares += numeros[i];
            contadorImpares++;
        }
    }
    const promedioPares = contadorPares > 0 ? sumaPares / contadorPares : 0;
    const promedioImpares = contadorImpares > 0 ? sumaImpares / contadorImpares : 0;    
    return { promedioPares, promedioImpares };
}
// Ejemplo de uso
const numerosParaPromedio = [ 2, 5, 8, 9, 4, 7  ];
const promediosParesImpares = calcularPromediosParesImpares(numerosParaPromedio);
console.log(`El promedio de los números pares es: ${promediosParesImpares.promedioPares}`);
console.log(`El promedio de los números impares es: ${promediosParesImpares.promedioImpares}`);
// Salida esperada: El promedio de los números pares es: 4.67
// Salida esperada: El promedio de los números impares es: 7
// Bloque duplicado eliminado porque la función 'calcularPromedioCalificacionesMayoresA70'
// y su ejemplo de uso ya están definidos anteriormente en este archivo.




//Ejercicio:  Promedio de calificaciones mayores a 70, Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
function calcularPromedioCalificacionesMayoresA70(calificaciones) {
    let suma = 0;
    let contador = 0;   
    for (let i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i] >= 70) {
            suma += calificaciones[i];
            contador++;
        }   
    }
    const promedio = contador > 0 ? suma / contador : 0;
    return promedio;
}
// Ejemplo de uso           
const calificacionesEstudiantes2 = [65, 80, 90, 50, 75];
const promedioCalificaciones2 = calcularPromedioCalificacionesMayoresA70(calificacionesEstudiantes2);
console.log(`El promedio de las calificaciones mayores o iguales a 70 es: ${promedioCalificaciones2}`);
// Salida esperada: El promedio de las calificaciones mayores o iguales a 70 es: 81.67
    



//Ejercicio:Contar números negativos en una lista, Dada una lista de números, contar cuántos son negativos.
function contarNumerosNegativos(numeros) {
    let contadorNegativos = 0;  
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] < 0) {
            contadorNegativos++;
        }
    }   
    return contadorNegativos;
}
// Ejemplo de uso   
const numerosIngresados2 = [3, -5, 0, 7, -1, -8];    
const totalNegativos2 = contarNumerosNegativos(numerosIngresados2);
console.log(`El total de números negativos ingresados es: ${totalNegativos2}`);
// Salida esperada: El total de números negativos ingresados es: 3




//Ejercicio: Promedio de edades: mayores vs menores de edad, Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
function calcularPromediosEdades(edades) {
    let sumaMayores = 0;    
    let contadorMayores = 0;
    let sumaMenores = 0;    
    let contadorMenores = 0;    
    for (let i = 0; i < edades.length; i++) {
        if (edades[i] >= 18) {
            sumaMayores += edades[i];
            contadorMayores++;
        }   
        else {
            sumaMenores += edades[i];
            contadorMenores++;
        }   
    }
    const promedioMayores = contadorMayores > 0 ? sumaMayores / contadorMayores : 0;
    const promedioMenores = contadorMenores > 0 ? sumaMenores / contadorMenores : 0;    
    return { promedioMayores, promedioMenores };
}
// Ejemplo de uso               
const edadesGrupo2 = [17, 20, 35, 15, 18];
const promediosEdades2 = calcularPromediosEdades(edadesGrupo2);
console.log(`El promedio de edades de mayores de edad es: ${promediosEdades2.promedioMayores}`);
console.log(`El promedio de edades de menores de edad es: ${promediosEdades2.promedioMenores}`);
// Salida esperada: El promedio de edades de mayores de edad es: 24.33
// Salida esperada: El promedio de edades de menores de edad es: 16




//Ejercicio:  Mostrar tablas de multiplicar de varios números,Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno
function mostrarTablasMultiplicar(numeros) {
    const tablas = {};  
    for (let i = 0; i < numeros.length; i++) {
        const numero = numeros[i];
        const tabla = [];   
        for (let j = 1; j <= 10; j++) {
            tabla.push(`${numero} x ${j} = ${numero * j}`);
        }
        tablas[numero] = tabla;
    }   
    return tablas;
}
// Ejemplo de uso
const numerosParaTablas = [3, 5];
const tablasDeMultiplicar = mostrarTablasMultiplicar(numerosParaTablas);
for (const numero in tablasDeMultiplicar) {
    console.log(`Tabla de multiplicar del ${numero}:`);
    const tabla = tablasDeMultiplicar[numero];
    for (let i = 0; i < tabla.length; i++) {
        console.log(tabla[i]);
    }   
    console.log(''); // Línea en blanco entre tablas
}
// Salida esperada:
// Tabla de multiplicar del 3:
// 3 x 1 = 3    
// 3 x 2 = 6
// 3 x 3 = 9
// 3 x 4 = 12       
// 3 x 5 = 15
// 3 x 6 = 18
// 3 x 7 = 21
// 3 x 8 = 24
// 3 x 9 = 27
// 3 x 10 = 30
//
// Tabla de multiplicar del 5:  
// 5 x 1 = 5       
// 5 x 2 = 10
// 5 x 3 = 15
// 5 x 4 = 20
// 5 x 5 = 25
// 5 x 6 = 30
// 5 x 7 = 35
// 5 x 8 = 40
// 5 x 9 = 45
// 5 x 10 = 50





//Ejercicio: Promedio de números pares e impares, Dada una lista de números, calcular el promedio de los pares y de los impares.
function calcularPromediosParesImpares(numeros) {
    let sumaPares = 0;    
    let contadorPares = 0;
    let sumaImpares = 0;    
    let contadorImpares = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            sumaPares += numeros[i];
            contadorPares++;
        }       
        else {
            sumaImpares += numeros[i];
            contadorImpares++;
        }   
    }               
    const promedioPares = contadorPares > 0 ? sumaPares / contadorPares : 0;    
    const promedioImpares = contadorImpares > 0 ? sumaImpares / contadorImpares : 0;
    return { promedioPares, promedioImpares };      
}
// Ejemplo de uso
const numerosParaPromedio2 = [2, 5, 8, 9, 4, 7];
const promediosParesImpares2 = calcularPromediosParesImpares(numerosParaPromedio2);
console.log(`El promedio de los números pares es: ${promediosParesImpares2.promedioPares}`);
console.log(`El promedio de los números impares es: ${promediosParesImpares2.promedioImpares}`);
// Salida esperada: El promedio de los números pares es: 4.67
// Salida esperada: El promedio de los números impares es: 7