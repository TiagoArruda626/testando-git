function exibirTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;    
}
function msgInicial(){
    exibirTexto('h1', "Jogo de adivinhar");
    exibirTexto('p', "Adivinhe o numero secreto entre 1 e 10");
}
msgInicial();

let listaNumeros = [];
let numeroLim = 10;
let numeroSe = geraraleatorio();
function geraraleatorio(){
    let numeroEscolhido = parseInt(Math.random() *numeroLim + 1);
    let quantNum = listaNumeros.length;

    if (quantNum == numeroLim){
        listaNumeros = [];
    }
    if (listaNumeros.includes(numeroEscolhido)){
        return geraraleatorio();
    }else{
        console.log(listaNumeros);
        listaNumeros.push(numeroEscolhido);
        console.log(listaNumeros);
        return numeroEscolhido;
    }
}

console.log(`O numero secreto e ${numeroSe}`);
let tent = 1;

function verificarChute() {
    let tentativis = tent > 1 ? "tentativas" : "tentativa";
    let msgtent = `Achou o numero secreto em ${tent} ${tentativis}`
    let chute = document.querySelector('input').value;
    console.log(`O chute foi ${chute}`);
        if(chute == numeroSe){
            exibirTexto('h1', `Voce acertou o numero secreto!!`);
            exibirTexto('p', msgtent);
            //chamar esse comando para achar um botao pela id e mudar o atributo escolhido.
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else if(chute > numeroSe){
            exibirTexto('p', `${chute} e maior que o numero secreto.`);
        } else{
            exibirTexto('p', `${chute} e menor que o numero secreto`);
        }
        tent++;
        limparCampo();
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function resetar(){
    numeroSe = geraraleatorio();
    limparCampo();
    tent = 1;
    msgInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}