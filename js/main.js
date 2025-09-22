let meLlamo = prompt("Bienvenido a nuestra empesa, podrias decirnos tu nombre por favor?");

const saludar = function (nombre) {
  alert("Un gusto conocerte " + nombre);
};

saludar(meLlamo);

let miEdad = parseInt(prompt("Nos podrias decir tu edad por favor?"));

const años = function (edad) {
  if (edad <= 17) {
    console.log("Es muy joven para ingresar a nuestra empresa, pero continuaremos.");
    alert("Tienes poca experiencia para estar por aqui, pero puedes continuar.");
  } else {
    console.log("Es adulto para estar en nuestra empresa, procederemos.");
    alert("Genial! tienes experiencia para estar por aqui, vamos a continuar.");
  }
};

años(miEdad);

alert("Para ingresar a nuestro trabajo necesitariamos que nos digas cuanto dinero quieres ganar por dia y cuantos dias a la semana quieres trabajar.");

let miDinero = parseInt(prompt("Cuanto dinero desearias ganar por dia?"));

let misDias = parseInt(prompt("Cuantos dias trabajaras a la semana?"));

function trabajo(dinero, dias) {
  if (dinero <= 50000 && dias <= 7) {
    console.log("Estamos dispuesto a aceptarlo");
    alert("Nos parece bien tu propuesta!");
  } else {
    console.log("Nos parece que se esta excediendo en sus requisitos");
    alert("Deberias pensar bien tus requisitos..");
  }
}

trabajo(miDinero, misDias);

alert("A continuacion le mostraremos los puestos que tenemos para ofrecerle");

let continuar = true;

while (continuar) {
  let menu = parseInt(prompt("1: Seguridad, 2: Repositor, 3: Supervisor"));

  switch (menu) {
    case 1:
      alert("Estaras a cargo de la seguridad de nuestra empresa");
      break;
    case 2:
      alert("Preparate para llevar cajas y cajas");
      break;
    case 3:
      alert("Tendras que controlar que todo funcione como debe ser");
      break;
    default:
      alert("Por favor indique bien el puesto a elegir");
  }

  let elegir = prompt("Desea elegir otro puesto? si/no").toLowerCase();
  if (elegir == "no") {
    continuar = false;
    alert("Muy bien, estas a unos pasos de ser el seleccionado");
  }
}

alert("Estos son los sectores el cual puedes trabajar para nosotros");

const sectores = ["Sector principal ", "Sector secundario ", "Area deposito ", "Area bodega"];

alert(sectores);

let salir = true;

while (salir) {
  let trabajo = prompt("Desea trabajar para nosotros? si/no").toLowerCase();
  if (trabajo == "si") {
    alert("Excelente!, te esperamos mañana mismo!");
    salir = false;
  } else if (trabajo == "no") {
    alert("No hay problema, puedes volver cuando quieras");
    salir = false;
  } else {
    alert("Por favor responde lo que te preguntamos");
  }
}
