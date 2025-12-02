

import libreria from "prompt-sync"
import { calcularSalarioBase, calcularDeducciones, calcularNeto } from "./funciones6";
const prompt = libreria


let valorHora = parseFloat(prompt("Ingrese el valor pagado por hora"))
let horasTrabajadas = parseFloat(prompt("Ingrese las horas tarbajadas"))

const base = calcularSalarioBase(horasTrabajadas, valorHora)

const deducciones = calcularDeducciones(base)

const neto = calcularNeto(base, deducciones)

console.log(`El salario base es de ${base} pesos\nLa deduccion total es de ${deducciones} pesos\nEl pago neto es de  pesos`)