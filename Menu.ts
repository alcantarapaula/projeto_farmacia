'use strict'

import { ProdutoController } from "./src/controller/ProdutoController";
import { Cosmetico } from "./src/model/Cosmetico";
import { Medicamento } from "./src/model/Medicamento";
import { Colors } from "./util/Colors";
import { Input } from "./util/Input";

const produtos = new ProdutoController();

const tiposProdutos = ['Medicamento', 'Cosmético']

let opcao: number;

export function main() {
  while(true) {
    console.log('\n******************************');
    console.log('BEM-VINDO A DROGARIA ONLINE');
    console.log('');
    console.log('Como podemos ajudar hoje?');
    console.log('');
    console.log('1 - Cadastrar um produto');
    console.log('2 - Mostrar produtos disponíveis');
    console.log('3 - Buscar produto por nome');
    console.log('4 - Buscar produto por ID');
    console.log('5 - Atualizar produto');
    console.log('6 - Deletar produto');
    console.log('0 - Finalizar atendimento');
    console.log('');

    opcao = Input.questionInt('Escolha uma opcao: ');

    if(opcao === 0){
      console.log('Atendimento finalizado, até a próxima!');
      sobre();
      process.exit(0);
    }

    switch(opcao) {
      case 1:
        console.log(Colors.fg.whitestrong, 'Cadastrar produto', Colors.reset);
        criarProduto();
        keyPress();
      break;
      case 2:
        console.log(Colors.fg.whitestrong, 'Produtos Cadastrados', Colors.reset);
        produtos.listarProdutos();
        keyPress();
      break;
      case 3:
        console.log(Colors.fg.whitestrong, 'Buscar produto por nome', Colors.reset);
        buscarProdutoPorNome();
        keyPress();
      break;
      case 4:
        console.log(Colors.fg.whitestrong, 'Buscar produto por ID', Colors.reset);
        buscarProdutoPorID();
        keyPress();
      break;
      case 5:
        console.log(Colors.fg.whitestrong, 'Atualizar produto', Colors.reset);
        atualizarProduto();
        keyPress();
      break;
      case 6:
        console.log(Colors.fg.whitestrong, 'Deletar produto', Colors.reset);
        deletarProdutoPelaID();
        keyPress();
      break;
      default:
        console.log('Opção inválida, tente novamente.')
        keyPress();
    }
  }
};

// Opção 1: Cadastrar

function criarProduto() {
  console.log('Digite o nome do produto');
  const nome = Input.question('');

  console.log('Digite o tipo do produto');
  const tipo = Input.keyInSelect(tiposProdutos, '', {cancel: false}) + 1;

  console.log('Digite o preço do produto');
  const preco = parseFloat(Input.question('').replace(',', '.'));

  switch(tipo) {
    case 1: 
      console.log('Digite o genérico do medicamento: ');
      const generico = Input.question('');
      produtos.criarProduto(new Medicamento(produtos.gerarID(), nome, tipo, preco, generico));
    break;
    case 2:
      console.log('Digite a fragrância do cosmético: ');
      const fragrancia = Input.question('');
      produtos.criarProduto(new Cosmetico(produtos.gerarID(), nome, tipo, preco, fragrancia));
  }

};

// Opção 3: Buscar por nome

function buscarProdutoPorNome(): void {
  console.log('Digite o nome do produto: ');
  const nome = Input.question('');
  produtos.consultarProdutoNome(nome);
};

// Opção 4: Buscar por ID

function buscarProdutoPorID(): void {
  console.log('Digite a ID do produto: ');
  const id = Input.questionInt('');
  produtos.consultarProdutoID(id);
};

// Opção 5: Atualizar produto

function atualizarProduto(): void {
  console.log('Digite a ID do produto: ');
  const id = Input.questionInt('');

  const produto = produtos.consultarID(id);

  if(produto !== null) {
    // Guardar valores atuais
    let nome: string = produto.nome;
    let preco: number = produto.preco;
    let tipo: number = produto.tipo;

    // Atualizar nome
    console.log(`\nNome atual: ${nome}`);
    console.log('Digite o novo nome do produto.\n(Pressione ENTER para manter o nome atual');

    let entrada = Input.question('');

    nome = entrada.trim() === '' ? nome : entrada;

    // Atualizar preço
    console.log(`\nPreço atual: R$ ${preco}`);
    console.log('Digite o novo preço.\n(Pressione ENTER para manter o preço atual');

    entrada = Input.question('');

    preco = entrada.trim() === '' ? preco : parseFloat(entrada.replace(',', '.'));

    // Atualização Medicamento x Fragrância

    switch(tipo) {
      case 1: // Medicamento
        let generico: string = (produto as Medicamento).generico;

        console.log(`\nGenérico atual: ${generico}`);
        console.log('Digite o novo genérico do medicamento.\n(Pressione ENTER para manter o genérico atual)');

        entrada = Input.question('');

        generico = entrada.trim() === '' ? generico : entrada;

        produtos.atualizarProduto(new Medicamento(id, nome, tipo, preco, generico));
      break;
      case 2: // Cosmético
        let fragrancia: string = (produto as Cosmetico).fragrancia;

        console.log(`\n Fragrância atual: ${fragrancia}`);
        console.log('Digite a nova fragrância.\n(Pressione ENTER para manter a fragrância atual');

        entrada = Input.question('');

        fragrancia = entrada.trim() === '' ? fragrancia : entrada;

        produtos.atualizarProduto(new Cosmetico(id, nome, tipo, preco, fragrancia));
      break;
    }
  }
  else {
    console.log(`Produto de ID: ${id} não encontrado.`);
  }
};

// Opção 6: deletar produto pela id

function deletarProdutoPelaID(): void {
  console.log('Digite a ID o produto:');
  const id = Input.questionInt('');

  console.log('Tem certeza de que dejesa deletar o produto?');
  const confirma = Input.keyInSelect(['SIM', 'NÃO'], '', {cancel: false});

  if(confirma === 0) produtos.deletarProduto(id);
  return
}


// Outras funções

function sobre(): void {
  console.log('\nDesenvolvido por Paula Alcantara - alcantara_paula@outlook.com\nGitHub: github.com/alcantarapaula\nLinkedIn: linkedin.com/in/alcantarapaula')
};

function keyPress(): void {
  console.log('Pressione enter para continuar: ')
  Input.prompt();
};

main();
