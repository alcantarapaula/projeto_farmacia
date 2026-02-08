'use strict'

import { Produto } from "../model/Produto";

export interface ProdutoRepository {

  // Métodos CRUD

  criarProduto(produto: Produto): void;
  listarProdutos(): void;
  consultarProdutoID(numero: number): void;
  consultarProdutoNome(nome: string): void;
  atualizarProduto(produto: Produto): void;
  deletarProduto(numero: number): void;

}