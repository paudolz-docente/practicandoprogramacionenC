const exercises = {
  "asignaciones": [
    {
      "title": "Calcular el doble",
      "difficulty": "facil",
      "topic": "Asignación simple",
      "statement": "Completa la asignación para guardar el doble de un número.",
      "code": "#include <stdio.h>\n\nint main() {\n    int numero = 6;\n    int doble;\n\n    doble {{0}} numero * 2;\n\n    printf(\"%d\", doble);\n    return 0;\n}",
      "answers": [
        [
          "=",
          "Para asignar un valor se utiliza =."
        ]
      ]
    },
    {
      "title": "Actualizar una variable",
      "difficulty": "facil",
      "topic": "Asignación con suma",
      "statement": "Completa el programa para aumentar la edad en una unidad.",
      "code": "#include <stdio.h>\n\nint main() {\n    int edad = 15;\n\n    edad {{0}} edad + 1;\n\n    printf(\"%d\", edad);\n    return 0;\n}",
      "answers": [
        [
          "=",
          "La variable de la izquierda recibe el nuevo valor."
        ]
      ]
    },
    {
      "title": "Usar operador compuesto",
      "difficulty": "facil",
      "topic": "Operador +=",
      "statement": "Completa la instrucción para sumar 5 puntos al marcador.",
      "code": "#include <stdio.h>\n\nint main() {\n    int puntos = 10;\n\n    puntos {{0}} 5;\n\n    printf(\"%d\", puntos);\n    return 0;\n}",
      "answers": [
        [
          "+=",
          "puntos += 5 equivale a puntos = puntos + 5."
        ]
      ]
    },
    {
      "title": "Área de un rectángulo",
      "difficulty": "facil",
      "topic": "Operación aritmética",
      "statement": "Completa la asignación para calcular el área de un rectángulo.",
      "code": "#include <stdio.h>\n\nint main() {\n    int base = 8;\n    int altura = 3;\n    int area;\n\n    area = base {{0}} altura;\n\n    printf(\"%d\", area);\n    return 0;\n}",
      "answers": [
        [
          "*",
          "El área se calcula multiplicando base por altura."
        ]
      ]
    },
    {
      "title": "Descuento de stock",
      "difficulty": "medio",
      "topic": "Operador -=",
      "statement": "Completa la instrucción para restar las unidades vendidas al stock.",
      "code": "#include <stdio.h>\n\nint main() {\n    int stock = 50;\n    int vendidos = 12;\n\n    stock {{0}} vendidos;\n\n    printf(\"%d\", stock);\n    return 0;\n}",
      "answers": [
        [
          "-=",
          "stock -= vendidos equivale a stock = stock - vendidos."
        ]
      ]
    },
    {
      "title": "Media con decimales",
      "difficulty": "medio",
      "topic": "Conversión de tipo",
      "statement": "Completa el programa para calcular la media con resultado decimal.",
      "code": "#include <stdio.h>\n\nint main() {\n    int suma = 17;\n    int cantidad = 4;\n    float media;\n\n    media = {{0}} suma / cantidad;\n\n    printf(\"%.2f\", media);\n    return 0;\n}",
      "answers": [
        [
          "(float)",
          "La conversión a float evita la división entera."
        ]
      ]
    },
    {
      "title": "Intercambio con variable auxiliar",
      "difficulty": "medio",
      "topic": "Variables auxiliares",
      "statement": "Completa el intercambio de valores entre a y b usando una variable auxiliar.",
      "code": "#include <stdio.h>\n\nint main() {\n    int a = 3;\n    int b = 9;\n    int aux;\n\n    aux = a;\n    a = {{0}};\n    b = {{1}};\n\n    printf(\"a=%d b=%d\", a, b);\n    return 0;\n}",
      "answers": [
        [
          "b",
          "a debe recibir el valor original de b."
        ],
        [
          "aux",
          "b debe recibir el valor original de a, guardado en aux."
        ]
      ]
    },
    {
      "title": "Incremento de contador",
      "difficulty": "medio",
      "topic": "Incremento",
      "statement": "Completa la instrucción para incrementar el contador en una unidad.",
      "code": "#include <stdio.h>\n\nint main() {\n    int contador = 0;\n\n    contador{{0}};\n\n    printf(\"%d\", contador);\n    return 0;\n}",
      "answers": [
        [
          "++",
          "contador++ incrementa la variable en una unidad."
        ]
      ]
    },
    {
      "title": "Consumo total",
      "difficulty": "avanzado",
      "topic": "Operador compuesto y producto",
      "statement": "Completa el cálculo del consumo total de una máquina.",
      "code": "#include <stdio.h>\n\nint main() {\n    float potencia = 2.5;\n    float horas = 6;\n    float consumo = 0;\n\n    consumo {{0}} potencia {{1}} horas;\n\n    printf(\"%.2f kWh\", consumo);\n    return 0;\n}",
      "answers": [
        [
          "+=",
          "Se acumula el consumo calculado."
        ],
        [
          "*",
          "El consumo se obtiene multiplicando potencia por horas."
        ]
      ]
    },
    {
      "title": "Normalizar porcentaje",
      "difficulty": "avanzado",
      "topic": "Asignación y división real",
      "statement": "Completa la asignación para convertir un porcentaje entero en valor decimal.",
      "code": "#include <stdio.h>\n\nint main() {\n    int porcentaje = 75;\n    float valor;\n\n    valor = porcentaje {{0}} {{1}};\n\n    printf(\"%.2f\", valor);\n    return 0;\n}",
      "answers": [
        [
          "/",
          "Hay que dividir el porcentaje."
        ],
        [
          "100.0",
          "Usar 100.0 fuerza una división real."
        ]
      ]
    }
  ],
  "condicionales": [
    {
      "title": "Mayor de edad",
      "difficulty": "facil",
      "topic": "if/else",
      "statement": "Completa la condición para comprobar si una persona es mayor de edad.",
      "code": "#include <stdio.h>\n\nint main() {\n    int edad = 19;\n\n    if (edad {{0}} 18) {\n        printf(\"Mayor de edad\");\n    } else {\n        printf(\"Menor de edad\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          ">=",
          "La mayoría de edad se cumple desde 18 años."
        ]
      ]
    },
    {
      "title": "Número positivo",
      "difficulty": "facil",
      "topic": "Operador relacional",
      "statement": "Completa la condición para detectar si un número es positivo.",
      "code": "#include <stdio.h>\n\nint main() {\n    int n = 7;\n\n    if (n {{0}} 0) {\n        printf(\"Positivo\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          ">",
          "Un número positivo es mayor que cero."
        ]
      ]
    },
    {
      "title": "Igualdad correcta",
      "difficulty": "facil",
      "topic": "Comparación",
      "statement": "Completa la condición para comprobar si la clave es correcta.",
      "code": "#include <stdio.h>\n\nint main() {\n    int clave = 1234;\n\n    if (clave {{0}} 1234) {\n        printf(\"Acceso permitido\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "==",
          "Para comparar igualdad se usa ==, no =."
        ]
      ]
    },
    {
      "title": "Par o impar",
      "difficulty": "facil",
      "topic": "Módulo",
      "statement": "Completa la condición para detectar si un número es par.",
      "code": "#include <stdio.h>\n\nint main() {\n    int n = 12;\n\n    if (n % 2 {{0}} 0) {\n        printf(\"Par\");\n    } else {\n        printf(\"Impar\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "==",
          "El resto debe ser igual a cero."
        ]
      ]
    },
    {
      "title": "Temperatura alta",
      "difficulty": "medio",
      "topic": "if/else",
      "statement": "Completa la condición para avisar si la temperatura supera el límite.",
      "code": "#include <stdio.h>\n\nint main() {\n    float temperatura = 85.5;\n\n    if (temperatura {{0}} 80) {\n        printf(\"Alarma\");\n    } else {\n        printf(\"Normal\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          ">",
          "La alarma se activa si supera 80."
        ]
      ]
    },
    {
      "title": "Rango válido",
      "difficulty": "medio",
      "topic": "Operador lógico AND",
      "statement": "Completa la condición para comprobar que una señal está entre 0 y 100.",
      "code": "#include <stdio.h>\n\nint main() {\n    int senal = 75;\n\n    if (senal >= 0 {{0}} senal <= 100) {\n        printf(\"Valor valido\");\n    } else {\n        printf(\"Valor fuera de rango\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "&&",
          "Deben cumplirse las dos condiciones a la vez."
        ]
      ]
    },
    {
      "title": "Alarma por dos causas",
      "difficulty": "medio",
      "topic": "Operador lógico OR",
      "statement": "Completa la condición para activar alarma si falla el sensor o la temperatura es alta.",
      "code": "#include <stdio.h>\n\nint main() {\n    int sensorFalla = 0;\n    float temperatura = 92;\n\n    if (sensorFalla == 1 {{0}} temperatura > 90) {\n        printf(\"Alarma\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "||",
          "Basta con que se cumpla una de las dos condiciones."
        ]
      ]
    },
    {
      "title": "Clasificación de nota",
      "difficulty": "medio",
      "topic": "else if",
      "statement": "Completa las condiciones para clasificar una nota.",
      "code": "#include <stdio.h>\n\nint main() {\n    float nota = 7.5;\n\n    if (nota < 5) {\n        printf(\"Suspenso\");\n    } else if (nota {{0}} 7) {\n        printf(\"Aprobado\");\n    } else {\n        printf(\"Notable o superior\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "<",
          "Si ya sabemos que nota no es menor que 5, falta comprobar si es menor que 7."
        ]
      ]
    },
    {
      "title": "Sistema habilitado",
      "difficulty": "avanzado",
      "topic": "Condición compuesta",
      "statement": "Completa la condición para arrancar solo si hay permiso y no hay emergencia.",
      "code": "#include <stdio.h>\n\nint main() {\n    int permiso = 1;\n    int emergencia = 0;\n\n    if (permiso == 1 {{0}} emergencia {{1}} 0) {\n        printf(\"Sistema arrancado\");\n    } else {\n        printf(\"Sistema bloqueado\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "&&",
          "Deben cumplirse ambas condiciones."
        ],
        [
          "==",
          "Hay que comprobar que emergencia vale 0."
        ]
      ]
    },
    {
      "title": "Comprobación de contraseña",
      "difficulty": "avanzado",
      "topic": "Negación lógica",
      "statement": "Completa la condición para mostrar error cuando la contraseña no sea correcta.",
      "code": "#include <stdio.h>\n\nint main() {\n    int passwordCorrecta = 0;\n\n    if ({{0}}passwordCorrecta) {\n        printf(\"Error de acceso\");\n    } else {\n        printf(\"Acceso permitido\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "!",
          "El operador ! niega una condición lógica."
        ]
      ]
    }
  ],
  "bucles": [
    {
      "title": "Contar del 1 al 5",
      "difficulty": "facil",
      "topic": "while",
      "statement": "Completa el bucle para mostrar los números del 1 al 5.",
      "code": "#include <stdio.h>\n\nint main() {\n    int i = 1;\n\n    while (i {{0}} 5) {\n        printf(\"%d\\n\", i);\n        i{{1}};\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "<=",
          "La condición debe incluir el 5."
        ],
        [
          "++",
          "i++ incrementa una unidad."
        ]
      ]
    },
    {
      "title": "Contador descendente",
      "difficulty": "facil",
      "topic": "for",
      "statement": "Completa el bucle para contar desde 5 hasta 1.",
      "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 5; i {{0}} 1; i{{1}}) {\n        printf(\"%d\\n\", i);\n    }\n\n    return 0;\n}",
      "answers": [
        [
          ">=",
          "Debe continuar mientras i sea mayor o igual que 1."
        ],
        [
          "--",
          "i-- decrementa una unidad."
        ]
      ]
    },
    {
      "title": "Sumar del 1 al 10",
      "difficulty": "facil",
      "topic": "for y acumulador",
      "statement": "Completa el programa para sumar los números del 1 al 10.",
      "code": "#include <stdio.h>\n\nint main() {\n    int suma = 0;\n\n    for (int i = 1; i <= 10; i++) {\n        suma {{0}} i;\n    }\n\n    printf(\"%d\", suma);\n    return 0;\n}",
      "answers": [
        [
          "+=",
          "suma += i acumula el valor de i."
        ]
      ]
    },
    {
      "title": "Repetir mensaje",
      "difficulty": "facil",
      "topic": "for",
      "statement": "Completa el bucle para mostrar un mensaje tres veces.",
      "code": "#include <stdio.h>\n\nint main() {\n    for (int i = 0; i {{0}} 3; i++) {\n        printf(\"Practicar C\\n\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "<",
          "Si i empieza en 0, i < 3 ejecuta tres repeticiones."
        ]
      ]
    },
    {
      "title": "Leer hasta cero",
      "difficulty": "medio",
      "topic": "while",
      "statement": "Completa el bucle para repetir mientras el número no sea cero.",
      "code": "#include <stdio.h>\n\nint main() {\n    int numero = 5;\n\n    while (numero {{0}} 0) {\n        printf(\"%d\\n\", numero);\n        numero--;\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "!=",
          "!= significa distinto de."
        ]
      ]
    },
    {
      "title": "Tabla de multiplicar",
      "difficulty": "medio",
      "topic": "for",
      "statement": "Completa el bucle para mostrar la tabla del 7 del 1 al 10.",
      "code": "#include <stdio.h>\n\nint main() {\n    int tabla = 7;\n\n    for (int i = 1; i <= 10; i++) {\n        printf(\"%d x %d = %d\\n\", tabla, i, tabla {{0}} i);\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "*",
          "La multiplicación se realiza con *."
        ]
      ]
    },
    {
      "title": "do while mínimo una vez",
      "difficulty": "medio",
      "topic": "do while",
      "statement": "Completa la estructura do while para ejecutar al menos una iteración.",
      "code": "#include <stdio.h>\n\nint main() {\n    int intentos = 0;\n\n    do {\n        intentos++;\n        printf(\"Intento %d\\n\", intentos);\n    } {{0}} (intentos < 3);\n\n    return 0;\n}",
      "answers": [
        [
          "while",
          "La estructura do while termina con while (condición)."
        ]
      ]
    },
    {
      "title": "Contar pares",
      "difficulty": "medio",
      "topic": "for y condicional",
      "statement": "Completa el programa para contar cuántos números pares hay del 1 al 20.",
      "code": "#include <stdio.h>\n\nint main() {\n    int pares = 0;\n\n    for (int i = 1; i <= 20; i++) {\n        if (i % 2 == 0) {\n            pares{{0}};\n        }\n    }\n\n    printf(\"%d\", pares);\n    return 0;\n}",
      "answers": [
        [
          "++",
          "pares++ incrementa el contador de pares."
        ]
      ]
    },
    {
      "title": "Bucle anidado matriz",
      "difficulty": "avanzado",
      "topic": "Bucles anidados",
      "statement": "Completa los bucles para imprimir una matriz de 3 filas y 4 columnas.",
      "code": "#include <stdio.h>\n\nint main() {\n    for (int fila = 0; fila < 3; fila++) {\n        for (int col = 0; col {{0}} 4; col++) {\n            printf(\"* \");\n        }\n        printf(\"\\n\");\n    }\n\n    return 0;\n}",
      "answers": [
        [
          "<",
          "Con col < 4 se obtienen cuatro columnas: 0, 1, 2 y 3."
        ]
      ]
    },
    {
      "title": "Buscar en un array",
      "difficulty": "avanzado",
      "topic": "for y bandera",
      "statement": "Completa el programa para marcar si se encuentra el valor buscado.",
      "code": "#include <stdio.h>\n\nint main() {\n    int datos[] = {3, 8, 12, 15};\n    int buscado = 12;\n    int encontrado = 0;\n\n    for (int i = 0; i < 4; i++) {\n        if (datos[i] == buscado) {\n            encontrado = {{0}};\n        }\n    }\n\n    printf(\"%d\", encontrado);\n    return 0;\n}",
      "answers": [
        [
          "1",
          "Se suele usar 1 para representar verdadero/encontrado."
        ]
      ]
    }
  ],
  "funciones": [
    {
      "title": "Función suma",
      "difficulty": "facil",
      "topic": "return",
      "statement": "Completa la función que devuelve la suma de dos números.",
      "code": "#include <stdio.h>\n\nint sumar(int a, int b) {\n    {{0}} a + b;\n}\n\nint main() {\n    printf(\"%d\", sumar(3, 4));\n    return 0;\n}",
      "answers": [
        [
          "return",
          "Una función que devuelve un valor necesita return."
        ]
      ]
    },
    {
      "title": "Función cuadrado",
      "difficulty": "facil",
      "topic": "Operador en función",
      "statement": "Completa la función para devolver el cuadrado de un número.",
      "code": "#include <stdio.h>\n\nint cuadrado(int x) {\n    return x {{0}} x;\n}\n\nint main() {\n    printf(\"%d\", cuadrado(5));\n    return 0;\n}",
      "answers": [
        [
          "*",
          "El cuadrado se obtiene multiplicando x por x."
        ]
      ]
    },
    {
      "title": "Llamada a función",
      "difficulty": "facil",
      "topic": "Llamadas",
      "statement": "Completa la llamada para mostrar el resultado de la función doble.",
      "code": "#include <stdio.h>\n\nint doble(int n) {\n    return n * 2;\n}\n\nint main() {\n    printf(\"%d\", {{0}}(6));\n    return 0;\n}",
      "answers": [
        [
          "doble",
          "La función definida se llama doble."
        ]
      ]
    },
    {
      "title": "Función sin retorno",
      "difficulty": "facil",
      "topic": "void",
      "statement": "Completa el tipo de la función que solo muestra un mensaje.",
      "code": "#include <stdio.h>\n\n{{0}} saludar() {\n    printf(\"Hola\");\n}\n\nint main() {\n    saludar();\n    return 0;\n}",
      "answers": [
        [
          "void",
          "Una función que no devuelve valor se declara como void."
        ]
      ]
    },
    {
      "title": "Máximo de dos números",
      "difficulty": "medio",
      "topic": "Función con if",
      "statement": "Completa la función para devolver el mayor de dos números.",
      "code": "#include <stdio.h>\n\nint maximo(int a, int b) {\n    if (a > b) {\n        return {{0}};\n    } else {\n        return {{1}};\n    }\n}\n\nint main() {\n    printf(\"%d\", maximo(9, 4));\n    return 0;\n}",
      "answers": [
        [
          "a",
          "Si a es mayor, se devuelve a."
        ],
        [
          "b",
          "Si no, se devuelve b."
        ]
      ]
    },
    {
      "title": "Función esPar",
      "difficulty": "medio",
      "topic": "Función booleana con int",
      "statement": "Completa la función para devolver 1 si el número es par.",
      "code": "#include <stdio.h>\n\nint esPar(int n) {\n    if (n % 2 == 0) {\n        return {{0}};\n    } else {\n        return {{1}};\n    }\n}\n\nint main() {\n    printf(\"%d\", esPar(10));\n    return 0;\n}",
      "answers": [
        [
          "1",
          "Se devuelve 1 para verdadero."
        ],
        [
          "0",
          "Se devuelve 0 para falso."
        ]
      ]
    },
    {
      "title": "Prototipo de función",
      "difficulty": "medio",
      "topic": "Prototipos",
      "statement": "Completa el prototipo para poder llamar a la función antes de definirla.",
      "code": "#include <stdio.h>\n\nint multiplicar(int a, int b);\n\nint main() {\n    printf(\"%d\", multiplicar(3, 5));\n    return 0;\n}\n\nint multiplicar(int a, int b) {\n    return a {{0}} b;\n}",
      "answers": [
        [
          "*",
          "Multiplicar se realiza con *."
        ]
      ]
    },
    {
      "title": "Función con acumulador",
      "difficulty": "medio",
      "topic": "Funciones y bucles",
      "statement": "Completa la función para sumar del 1 hasta n.",
      "code": "#include <stdio.h>\n\nint sumaHasta(int n) {\n    int suma = 0;\n\n    for (int i = 1; i <= n; i++) {\n        suma += {{0}};\n    }\n\n    return suma;\n}\n\nint main() {\n    printf(\"%d\", sumaHasta(5));\n    return 0;\n}",
      "answers": [
        [
          "i",
          "Debe acumularse el valor de cada iteración."
        ]
      ]
    },
    {
      "title": "Factorial",
      "difficulty": "avanzado",
      "topic": "Funciones y bucles",
      "statement": "Completa la función para calcular el factorial de un número.",
      "code": "#include <stdio.h>\n\nint factorial(int n) {\n    int resultado = 1;\n\n    for (int i = 1; i <= n; i++) {\n        resultado {{0}} i;\n    }\n\n    return resultado;\n}\n\nint main() {\n    printf(\"%d\", factorial(5));\n    return 0;\n}",
      "answers": [
        [
          "*=",
          "resultado *= i equivale a resultado = resultado * i."
        ]
      ]
    },
    {
      "title": "Función esPrimo",
      "difficulty": "avanzado",
      "topic": "Funciones, bucles y condicionales",
      "statement": "Completa la función para devolver 1 si el número es primo y 0 si no lo es.",
      "code": "#include <stdio.h>\n\nint esPrimo(int n) {\n    if (n <= 1) {\n        return 0;\n    }\n\n    for (int i = 2; i < n; i++) {\n        if (n % i {{0}} 0) {\n            return 0;\n        }\n    }\n\n    return {{1}};\n}\n\nint main() {\n    printf(\"%d\", esPrimo(7));\n    return 0;\n}",
      "answers": [
        [
          "==",
          "Para comparar igualdad se usa ==."
        ],
        [
          "1",
          "Si no se encuentra ningún divisor, el número es primo."
        ]
      ]
    }
  ]
};

const conceptNames = {
  asignaciones: "Asignaciones",
  condicionales: "Condicionales",
  bucles: "Bucles",
  funciones: "Funciones"
};

const difficultyNames = {
  facil: "Fácil",
  medio: "Medio",
  avanzado: "Avanzado"
};

let currentConcept = null;
let currentExerciseIndex = 0;
let visibleExercises = [];

const conceptPanel = document.getElementById("conceptPanel");
const practicePanel = document.getElementById("practicePanel");
const exerciseButtons = document.getElementById("exerciseButtons");
const conceptTitle = document.getElementById("conceptTitle");
const exerciseMeta = document.getElementById("exerciseMeta");
const exerciseTitle = document.getElementById("exerciseTitle");
const statementText = document.getElementById("statementText");
const codeBlock = document.getElementById("codeBlock");
const exerciseForm = document.getElementById("exerciseForm");
const feedback = document.getElementById("feedback");
const backButton = document.getElementById("backButton");
const resetButton = document.getElementById("resetButton");
const showSolutionButton = document.getElementById("showSolutionButton");
const difficultyFilter = document.getElementById("difficultyFilter");

document.querySelectorAll(".concept-card").forEach(button => {
  button.addEventListener("click", () => selectConcept(button.dataset.concept));
});

difficultyFilter.addEventListener("change", () => {
  currentExerciseIndex = 0;
  renderExerciseButtons();
  renderExercise();
});

backButton.addEventListener("click", () => {
  practicePanel.classList.add("hidden");
  conceptPanel.classList.remove("hidden");
  feedback.classList.add("hidden");
});

resetButton.addEventListener("click", () => {
  renderExercise();
});

showSolutionButton.addEventListener("click", () => {
  const exercise = getCurrentExercise();

  exercise.answers.forEach((answer, index) => {
    const input = document.querySelector(`[data-blank="${index}"]`);
    input.value = answer[0];
    input.classList.remove("incorrect");
    input.classList.add("correct");
  });

  showFeedback("success", "Solución mostrada", [
    "Se han completado los huecos con las respuestas esperadas.",
    "Revísalas e intenta después resolver otro ejercicio sin ayuda."
  ]);
});

exerciseForm.addEventListener("submit", event => {
  event.preventDefault();
  validateExercise();
});

function selectConcept(concept) {
  currentConcept = concept;
  currentExerciseIndex = 0;
  difficultyFilter.value = "todos";

  conceptPanel.classList.add("hidden");
  practicePanel.classList.remove("hidden");
  conceptTitle.textContent = conceptNames[concept];

  renderExerciseButtons();
  renderExercise();
}

function renderExerciseButtons() {
  const filter = difficultyFilter.value;
  visibleExercises = exercises[currentConcept]
    .map((exercise, originalIndex) => ({ ...exercise, originalIndex }))
    .filter(exercise => filter === "todos" || exercise.difficulty === filter);

  exerciseButtons.innerHTML = "";

  if (visibleExercises.length === 0) {
    exerciseButtons.innerHTML = "<p>No hay ejercicios para este filtro.</p>";
    return;
  }

  visibleExercises.forEach((exercise, index) => {
    const button = document.createElement("button");
    button.className = "exercise-button";
    button.innerHTML = `
      Ejercicio ${exercise.originalIndex + 1}: ${escapeHtml(exercise.title)}
      <span class="badge">${difficultyNames[exercise.difficulty]}</span>
    `;
    button.addEventListener("click", () => {
      currentExerciseIndex = index;
      renderExercise();
    });

    exerciseButtons.appendChild(button);
  });
}

function renderExercise() {
  if (!visibleExercises.length) {
    return;
  }

  const exercise = getCurrentExercise();
  const buttons = document.querySelectorAll(".exercise-button");

  buttons.forEach((button, index) => {
    button.classList.toggle("active", index === currentExerciseIndex);
  });

  exerciseMeta.textContent = `${conceptNames[currentConcept]} · ${difficultyNames[exercise.difficulty]} · Ejercicio ${exercise.originalIndex + 1}`;
  exerciseTitle.textContent = exercise.title;
  statementText.textContent = exercise.statement;
  feedback.className = "feedback hidden";
  feedback.innerHTML = "";

  codeBlock.innerHTML = buildCodeWithInputs(exercise.code);
}

function buildCodeWithInputs(code) {
  return escapeHtml(code).replace(/\{\{(\d+)\}\}/g, (_, index) => {
    return `<input class="blank-input" data-blank="${index}" aria-label="Hueco ${Number(index) + 1}" autocomplete="off" />`;
  });
}

function validateExercise() {
  const exercise = getCurrentExercise();
  let correct = 0;
  const messages = [];

  exercise.answers.forEach((answerData, index) => {
    const expected = normalize(answerData[0]);
    const explanation = answerData[1];
    const input = document.querySelector(`[data-blank="${index}"]`);
    const value = normalize(input.value);

    input.classList.remove("correct", "incorrect");

    if (value === expected) {
      correct++;
      input.classList.add("correct");
      messages.push(`Hueco ${index + 1}: correcto.`);
    } else {
      input.classList.add("incorrect");
      messages.push(`Hueco ${index + 1}: revisa tu respuesta. Pista: ${explanation}`);
    }
  });

  const total = exercise.answers.length;

  if (correct === total) {
    showFeedback("success", `¡Muy bien! ${correct}/${total} aciertos`, messages);
  } else if (correct > 0) {
    showFeedback("partial", `Vas bien: ${correct}/${total} aciertos`, messages);
  } else {
    showFeedback("error", `Sigue intentándolo: ${correct}/${total} aciertos`, messages);
  }
}

function showFeedback(type, title, messages) {
  feedback.className = `feedback ${type}`;
  feedback.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <ul>
      ${messages.map(message => `<li>${escapeHtml(message)}</li>`).join("")}
    </ul>
  `;
}

function getCurrentExercise() {
  return visibleExercises[currentExerciseIndex];
}

function normalize(text) {
  return String(text).replace(/\s+/g, "").trim();
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
