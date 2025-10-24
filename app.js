const inputNombreEmpresa = document.getElementById('inputNombreEmpresa');
const inputNombreEnlace = document.getElementById('inputNombreEnlace');
const inputTelefono = document.getElementById('inputTelefono');
const btnCancelar = document.getElementById('btnCancelar');
const btnRegistrar = document.getElementById('btnRegistrar');

btnRegistrar.addEventListener('click',()=>{
    const nombreEmpresa = inputNombreEmpresa.value;
    const nombreenlace = inputNombreEnlace.value;
    const telefono = inputTelefono.value;


    const person = {
        nombreEmpresa,
        nombreenlace,
        telefono
    }

    console.log(person);
    const jsonString = JSON.stringify(person);
    console.log(jsonString);
    sessionStorage.setItem('person',jsonString);
});

btnCancelar.addEventListener('click',()=>{
    sessionStorage.removeItem('person');
});

document.addEventListener('DOMContentLoaded', ()=>{
    const datasession = sessionStorage.getItem('person');

    if(datasession !== null)
    {
        console.log(datasession);

        const personx = JSON.parse(datasession);
        inputNombreEmpresa.value = personx.nombreEmpresa;
        inputNombreEnlace.value = personx.nombreenlace;
        inputTelefono.value = personx.telefono;
    }
});