/*Exercício 5: Simulador de Log de Auditoria (Modo Escuro)
Contextualização: O departamento de TI da "IndustrialCorp" exige que toda alteração 
de preferência de acessibilidade do usuário seja registrada no console do sistema 
para fins de auditoria.
Desafio: Crie um botão que alterna entre "Modo Claro" e "Modo Escuro" 
(alterando cores de fundo e texto). Utilize o useEffect para que, toda vez que o tema
 for alterado, o sistema dispare um console.log informando: "O usuário alterou o tema
  para [NOME DO TEMA] em [HORA ATUAL]". 
O log só deve disparar quando o tema mudar, e não em outros eventos da página.*/


import { useState, useEffect } from 'react'


export function Exercicio5() {
// 1. Estado para controlar se o modo escuro está ativo
    const [darkMode, setDarkMode] = useState(false);

    // 2. useEffect monitorando a mudança de tema
    useEffect(() => {
        const temaAtual = darkMode ? "Escuro" : "Claro";
        const hora = new Date().toLocaleTimeString();
        
        console.log(`Auditoria: O usuário alterou o tema para ${temaAtual} em ${hora}`);
        
    }, [darkMode]); // O log só dispara quando 'darkMode' muda

    return (
        /* 3. Estilização dinâmica baseada no estado darkMode */
        <div className={`flex flex-col items-center justify-center h-screen transition-colors duration-500 
            ${darkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}`}>
            
            <h1 className="text-2xl font-bold mb-6">
                Modo Atual: {darkMode ? 'Escuro 🌙' : 'Claro ☀️'}
            </h1>

            <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`px-6 py-2 rounded-full font-medium border-2 transition-all
                    ${darkMode 
                        ? 'bg-white text-black border-white hover:bg-gray-200' 
                        : 'bg-black text-white border-black hover:bg-gray-800'}`}
            >
                Alternar Tema
            </button>

            <p className="mt-4 text-sm opacity-60 italic">
                Verifique o console (F12) para ver o log de auditoria.
            </p>
        </div>
    );
}