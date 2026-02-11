/* lOCAL STORAGE

setItem()  
*GUARDA DATOS O LISTAS
--- getItem()
*EXTRAE DATOS DE LOCALSTORAGE

--- removeItem() 
ELIMINA UN DATO O LISTA

--- clear()

*ELIMINA DATOS

Los datos se guardan por : {clave:valor}




OBJETO JSON
stringigy()
*convierte cualquier dato a texto

parse()
invierte un dato de texto a origen


objeto --> texto --> objeto

*/


//variable globales

let nombre = document.querySelector("#nombre-input");
let precio = document.querySelector("#precio-input");
let descripcion = document.querySelector("#descripcion-input");
let imagen = document.querySelector("#Imagen-input");
let btnGuardar = document.querySelector("#btn-guardar");

//eevento al boton guardar

btnGuardar.addEventListener('click', ()=>{
   let producto = validForm(); 
   if(producto == null){
    return
   }else{
    saveProduct(producto);
   }
})

//function para validar datos del formulario

function validForm(){
    let producto;
    if (nombre.value && precio.value && descripcion.value && imagen.value){
        producto ={
            "nombre": nombre.value,
            "precio": precio.value,
            "descripcion": descripcion.value,
            "imagen": imagen.value
        }

        nombre.value = "";
        precio.value = "";
        descripcion.value = "";
        imagen.value = "";
        console.log(producto);
        return producto;

    }else {
        alert('Todos los campos son obligatorios')
        return;
    }
}

//funcion para guardar producto en localStorage
function saveProduct(product){

    //extraer datos del localStorage previamente guardados
    let productoGuardado = JSON.parse(localStorage.getItem("productos")) || [];
    //agregar el nuevo producto al array
    productoGuardado.push(product);
    //guardar en localStorage
    localStorage.setItem("productos", JSON.stringify(productoGuardado));
    //avisar al usuario que se guardo el producto
    alert("Producto guardado con exito ");

}