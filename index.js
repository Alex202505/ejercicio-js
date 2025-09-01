// let stack = [10, 20, 30];
// stack.pop();
// console.log(stack);
// let eliminadosStack = [30];
// console.log(eliminadosStack);

// let frutitas = ["manzana", "pera", "banana"];
// console.log(frutitas[1]);
// frutitas.push("naranja");
// console.log(frutitas);
// console.log(frutitas[2]);

// for (let i = 2; i <= 30; i = i + 2) {
//   console.log(i);
// }

// let num;

// do {
//   num = prompt("Ingresa un número mayor a 250", 0);
// } while (num <= 250 && num);

function ejercicio5() {
  let numeroIngresado = 1;

  while (true) {
    numeroIngresado = prompt("numero positivo");

    if (numeroIngresado > 0) {
      break;
    }
  }
}

ejercicio5();
