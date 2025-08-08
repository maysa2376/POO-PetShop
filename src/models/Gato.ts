import { Animal } from './Animal';

export class Gato extends Animal {
  #pelagem: string;
  #raca: string;

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: string,
    pelagem: string,
    raca: string
  ) {
    super(nome, idade, peso, tutor);
    this.#pelagem = pelagem;
    this.#raca = raca;
  }

  get pelagem(): string {
    return this.#pelagem;
  }

  set pelagem(novaPelagem: string) {
    this.#pelagem = novaPelagem;
  }

  get raca(): string {
    return this.#raca;
  }

  set raca(novaRaca: string) {
    this.#raca = novaRaca;
  }

  recomendarTosa(): string {
    if (this.#pelagem.toLowerCase() === 'longa') {
      return 'Recomenda-se tosa a cada 2 meses para gatos de pelagem longa.';
    } else if (this.#pelagem.toLowerCase() === 'curta') {
      return 'Tosa ocasional, geralmente só em caso de nós ou sujeira.';
    } else {
      return 'Verifique com o veterinário sobre a tosa ideal para seu gato.';
    }
  }
}
