// src/models/Animal.ts
export class Animal {
  #nome: string;
  #idade: number;
  #peso: number;
  #tutor: string;
  
  constructor(nome: string, idade: number, peso: number, tutor: string) {
    this.#nome = nome;
    this.#idade = idade;
    this.#peso = peso;
    this.#tutor = tutor;
  }

  getNome(): string {
    return this.#nome;
  }
  getIdade(): number {
    return this.#idade;
  }
  getPeso(): number {
    return this.#peso;
  }
  getTutor(): string {
    return this.#tutor;
  }

 setIdade(novaIdade: number): void {
    if (novaIdade < 0) {
      throw new Error('Idade não pode ser negativa.');
    }
    this.#idade = novaIdade;
  }

  setPeso(novoPeso: number): void {
    if (novoPeso <= 0) {
      throw new Error('Peso deve ser maior que zero.');
    }
    this.#peso = novoPeso;
  }
}