// src/models/Cachorro.ts

import { Animal } from './Animal';

export class Cachorro extends Animal {
  #raca: string;
  #porte: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: string,
    raca: string,
    porte: string
  ) {
    super(nome, idade, peso, tutor); // Chama o construtor da classe pai (Animal)
    this.#raca = raca;
    this.#porte = porte;
  }

  get raca(): string {
    return this.#raca;
  }

  get porte(): string {
    return this.#porte;
  }

  setRaca(novaRaca: string): void {
    this.#raca = novaRaca;
  }

  setPorte(novoPorte: string): void {
    this.#porte = novoPorte;
  }
  recomendarBanho(): string {
    if (this.porte === 'Grande') {
      return 'Banho recomendado a cada 7 dias para cachorros grandes.';
    } else if (this.porte === 'Pequeno') {
      return 'Banho recomendado a cada 10 dias para cachorros pequenos.';
    } else {
      return 'Banho recomendado a cada 15 dias.';
    }
  }
}
