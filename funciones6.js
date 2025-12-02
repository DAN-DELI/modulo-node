


export function calcularSalarioBase(valorHora, horasTrabajadas){
    return valorHora * horasTrabajadas
} 



export function calcularDeducciones(salarioBase){
    //Realiza una deduccion del 10%
    const porcentajeDeduccion = 0.15
    return salarioBase * porcentajeDeduccion
} 



export function calcularNeto(salarioBase, deduccion){
    const salarioNeto = salarioBase - deduccion
    return salarioNeto
}