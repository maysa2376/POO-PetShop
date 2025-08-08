import { Animal } from './Animal';

export class Peixe extends Animal {
  #tipoAgua: string;        // Ex: doce, salgada
  #tamanhoAquario: number;  // em litros

  constructor(
    nome: string,
    idade: number,
    peso: number,
    tutor: string,
    tipoAgua: string,
    tamanhoAquario: number
  ) {
    super(nome, idade, peso, tutor);
    this.#tipoAgua = tipoAgua;
    this.#tamanhoAquario = tamanhoAquario;
  }

  get tipoAgua(): string {
    return this.#tipoAgua;
  }

  set tipoAgua(novoTipo: string) {
    this.#tipoAgua = novoTipo;
  }

  get tamanhoAquario(): number {
    return this.#tamanhoAquario;
  }

  setTamanhoAquario(novoTamanho: number): void {
    if (novoTamanho <= 0) {
      throw new Error('O tamanho do aquário deve ser maior que zero.');
    }
    this.#tamanhoAquario = novoTamanho;
  }

  recomendarLimpezaAquario(): string {
    if (this.#tamanhoAquario < 20) {
      return 'Limpeza recomendada a cada 3 dias para aquários pequenos.';
    } else if (this.#tamanhoAquario < 50) {
      return 'Limpeza recomendada a cada semana para aquários médios.';
    } else {
      return 'Limpeza recomendada a cada 15 dias para aquários grandes.';
    }
  }
}
