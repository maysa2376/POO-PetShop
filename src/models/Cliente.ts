export class Cliente {
  #nome: string;
  #idade: number;
  #endereco: string;
  #CPF: number;

  constructor(nome: string, idade: number, endereco: string, CPF: number) {
    this.#nome = nome;
    this.#idade = idade;
    this.#endereco = endereco;
    this.#CPF = CPF;
  }

  getNome(): string {
    return this.#nome;
  }
  
  getIdade(): number {
    return this.#idade;
  }

  getEndereco(): string {
    return this.#endereco;
  }

  getCPF(): number {
    return this.#CPF;
  }

  // Setter
  setEndereco(novoEndereco: string): void {
    this.#endereco = novoEndereco;
  }
}
