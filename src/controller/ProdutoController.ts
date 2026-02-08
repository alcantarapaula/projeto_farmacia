'use strict'

import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

  private listaProdutos = new Array<Produto>;
  public numeroID = 0;

  criarProduto(produto: Produto): void {
    this.listaProdutos.push(produto);
    console.log(`\nO produto ${produto.nome} (id: ${produto.id}) foi cadastrado com sucesso!`);
  }

  listarProdutos(): void {
    for(let produto of this.listaProdutos) {
      produto.visualizar();
    };
  }

  consultarProdutoID(numero: number): void {
    const consultaID = this.consultarID(numero);
    if(consultaID !== null)
      consultaID.visualizar();
    else
      console.log('\nProduto não encontrado');
  }

  consultarProdutoNome(nome: string): void {
    for(let produto of this.listaProdutos){
      if(produto.nome.includes(nome))
        produto.visualizar();
    }
  }

  atualizarProduto(produto: Produto): void {
    const consultaID = this.consultarID(produto.id);
    if(consultaID !== null){
      this.listaProdutos[this.listaProdutos.indexOf(consultaID)] = produto;
      console.log(`\nProduto de ID: ${produto.id} atualizado com sucesso`);
    }
    else
      console.log('\nProduto não encontrado');
  }

  deletarProduto(numero: number): void {
    const consultaID = this.consultarID(numero);
    if(consultaID !== null) {
      this.listaProdutos.splice(this.listaProdutos.indexOf(consultaID), 1);
      console.log(`\nProduto de ID: ${numero} deletado com sucesso`);
    }
    else 
      console.log('\nProduto não encontrado');
  }

  gerarID(): number{
    return ++ this.numeroID;
  }

  public consultarID(numero: number): Produto | null {
    for(let produto of this. listaProdutos) {
      if(produto.id === numero)
        return produto;
    }
    return null;
  }
  
}