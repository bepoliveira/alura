console.log(`\n Trabalhando com condicionais`);
const listaDeDestinos = new Array(`Salvador`, `São Paulo`, `Rio de Janeiro`);
const idadeComprador = 25;
const estaAcompanhada = false;
let temPassagemComprada = false;
const destino = "Salvador";

console.log("\n Destinos Possíveis");
console.log(listaDeDestinos);

const podeComprar = idadeComprador >= 18 || estaAcompanhada == true;

let contador = 0;
let destinoExiste = false;
while(contador<3){
    
    if(listaDeDestinos[contador]== destino){
        console.log("Destino Existe");
        destinoExiste = true
        

    }
    contador+=1;
}
console.log("Destino existe: ", destinoExiste);
if(podeComprar && destinoExiste){;
    console.log("Boa Viagem");
}else{
    console.log("Não podemos vender");
}
for(let cont= 0;cont< 3;cont+=1 ){
    
    if(listaDeDestinos[contador]== destino){
        destinoExiste = true
        

    }

}