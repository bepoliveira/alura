console.log(`Trabalhando com condicionais`);


const listaDeDestinos = new Array(`Salvador`, `São Paulo`, `Rio de Janeiro`);
const idadeComprador = 16;
const estaAcompanhada = false;
const temPassagemComprada = true;

console.log("Destinos Possíveis");
console.log(listaDeDestinos);
//IF E ELSE, TENTAR USAR O MINIMO POSSIVEL
//if(idadeComprador >= 18) {
//   console.log("Comprador maior de idade");
//   listaDeDestinos.splice(1,1); //removendo item
//}else if(estaAcompanhada==true){
//       console.log("Comprador está acompanhado");
//       listaDeDestinos.splice(1,1);
//   }else{
//       console.log("Não é maior de idade");
//};

//ENSINANDO AND E OR
if (idadeComprador >= 18 || estaAcompanhada == true) {;
    console.log("Boa Viagem");
    listaDeDestinos.splice(1, 1); //removendo item
} else {
    console.log("Não é maior de idade");
};
console.log("Embarque \n\n");
if(idadeComprador >=18 && temPassagemComprada){;
    console.log("Boa viagem!");
}else{;
    console.log("Você não pode entrar.");
}


//console.log(idadeComprador > 18);
//console.log(idadeComprador < 18);
//console.log(idadeComprador <= 18);
//console.log(idadeComprador >= 18);
//console.log(idadeComprador == 18);

