import { useState } from 'react';
import { Animal } from './models/Animal';
import { Cliente } from './models/Cliente';

export default function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [animais, setAnimais] = useState<Animal[]>([]);

  const [nomeCliente, setNomeCliente] = useState('');
  const [idadeCliente, setIdadeCliente] = useState('');
  const [enderecoCliente, setEnderecoCliente] = useState('');
  const [cpfCliente, setCpfCliente] = useState('');

  const [nomeAnimal, setNomeAnimal] = useState('');
  const [idadeAnimal, setIdadeAnimal] = useState('');
  const [pesoAnimal, setPesoAnimal] = useState('');
  const [tutorAnimal, setTutorAnimal] = useState('');

  // Cadastrar cliente
  const cadastrarCliente = () => {
    if (!nomeCliente || !idadeCliente || !enderecoCliente || !cpfCliente) {
      alert('Preencha todos os campos do cliente!');
      return;
    }

    const idade = parseInt(idadeCliente);
    if (isNaN(idade)) {
      alert('Idade inválida!');
      return;
    }

    const cpf = Number(cpfCliente);
    if (isNaN(cpf)) {
      alert('CPF inválido!');
      return;
    }

    const novoCliente = new Cliente(nomeCliente, idade, enderecoCliente, cpf);
    setClientes([...clientes, novoCliente]);

    setNomeCliente('');
    setIdadeCliente('');
    setEnderecoCliente('');
    setCpfCliente('');
  };

  // Cadastrar animal
  const cadastrarAnimal = () => {
    if (!nomeAnimal || !idadeAnimal || !pesoAnimal || !tutorAnimal) {
      alert('Preencha todos os campos do animal!');
      return;
    }

    const idade = parseInt(idadeAnimal);
    if (isNaN(idade)) {
      alert('Idade inválida!');
      return;
    }

    const peso = parseFloat(pesoAnimal);
    if (isNaN(peso)) {
      alert('Peso inválido!');
      return;
    }

    // Verificar se tutor existe
    const tutorExiste = clientes.find(c => c.getNome() === tutorAnimal);
    if (!tutorExiste) {
      alert('Tutor não encontrado. Cadastre o tutor primeiro.');
      return;
    }

    const novoAnimal = new Animal(nomeAnimal, idade, peso, tutorAnimal);
    setAnimais([...animais, novoAnimal]);

    setNomeAnimal('');
    setIdadeAnimal('');
    setPesoAnimal('');
    setTutorAnimal('');
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Cadastro de Clientes</h1>
      <input
        placeholder="Nome"
        value={nomeCliente}
        onChange={e => setNomeCliente(e.target.value)}
      />
      <input
        placeholder="Idade"
        type="number"
        value={idadeCliente}
        onChange={e => setIdadeCliente(e.target.value)}
      />
      <input
        placeholder="Endereço"
        value={enderecoCliente}
        onChange={e => setEnderecoCliente(e.target.value)}
      />
      <input
        placeholder="CPF"
        type="number"
        value={cpfCliente}
        onChange={e => setCpfCliente(e.target.value)}
      />
      <button onClick={cadastrarCliente}>Cadastrar Cliente</button>

      <hr />

      <h1>Cadastro de Animais</h1>
      <input
        placeholder="Nome do Animal"
        value={nomeAnimal}
        onChange={e => setNomeAnimal(e.target.value)}
      />
      <input
        placeholder="Idade"
        type="number"
        value={idadeAnimal}
        onChange={e => setIdadeAnimal(e.target.value)}
      />
      <input
        placeholder="Peso"
        type="number"
        value={pesoAnimal}
        onChange={e => setPesoAnimal(e.target.value)}
      />
      <input
        placeholder="Nome do Tutor"
        value={tutorAnimal}
        onChange={e => setTutorAnimal(e.target.value)}
      />
      <button onClick={cadastrarAnimal}>Cadastrar Animal</button>

      <hr />

      <h2>Lista de Animais e Tutores</h2>
      <ul>
        {animais.map((animal, idx) => (
          <li key={idx}>
            Animal: {animal.getNome()} - Tutor: {animal.getTutor()}
          </li>
        ))}
      </ul>
    </div>
  );
}
