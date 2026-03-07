import { useState } from 'react';
import { Exercicio1 } from './components/Exercicio1';
import { Exercicio2 } from './components/Exercicio2';
import { Exercicio3 } from './components/Exercicio3';
import { Exercicio4 } from './components/Exercicio4';
import { Exercicio5 } from './components/Exercicio5';
import { Exercicio6 } from './components/Exercicio6';

function App() {
  // Estado para saber qual exercício mostrar (começa com o 1)
  const [tela, setTela] = useState(1);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* 1. Menu de Navegação */}
      <nav className="flex flex-wrap justify-center gap-4 mb-10">
        <button onClick={() => setTela(1)} className={`px-4 py-2 rounded ${tela === 1 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 1</button>
        <button onClick={() => setTela(2)} className={`px-4 py-2 rounded ${tela === 2 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 2</button>
        <button onClick={() => setTela(3)} className={`px-4 py-2 rounded ${tela === 3 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 3</button>
        <button onClick={() => setTela(4)} className={`px-4 py-2 rounded ${tela === 4 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 4</button>
        <button onClick={() => setTela(5)} className={`px-4 py-2 rounded ${tela === 5 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 5</button>
        <button onClick={() => setTela(6)} className={`px-4 py-2 rounded ${tela === 6 ? 'bg-blue-600 text-white' : 'bg-white border'}`}>Ex 6</button>
      </nav>

      {/* 2. Área de Exibição (Onde a mágica acontece) */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        {tela === 1 && <Exercicio1 />}
        {tela === 2 && <Exercicio2 />}
        {tela === 3 && <Exercicio3 />}
        {tela === 4 && <Exercicio4 />}
        {tela === 5 && <Exercicio5 />}
        {tela === 6 && <Exercicio6/>}
      </div>

    </div>
  );
}

export default App;