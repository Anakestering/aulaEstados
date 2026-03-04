/*Exercício 3: Sistema de Alerta com Auto-Fechamento (Timer)
Contextualização: Para melhorar a experiência do usuário (UX)
 no portal "EduTech", as mensagens de sucesso ao salvar um perfil não devem ficar 
 na tela para sempre; elas devem desaparecer sozinhas.
Desafio: Crie um botão "Salvar Perfil". Ao clicar, um estado exibirMensagem torna-se
 true e um texto "Perfil salvo com sucesso!" aparece. Utilize o useEffect para que, 
 assim que a mensagem aparecer (true), um setTimeout 
seja disparado para mudar o estado para false após 3 segundos.*/


import { useState, useEffect } from 'react'


export function Exercicio3() {

    const[exibirMensagem,setExibirMensagem] = useState(false);

    useEffect(() => {
        if (!exibirMensagem) return;

        const timer = setTimeout(() => {
            setExibirMensagem(false)
        },3000)

        return () => clearTimeout(timer);
    },[exibirMensagem])

    return(
        <div className="flex flex-col justify-center items-center h-screen bg-slate-100 gap-4">
            
            {/* Alerta Flutuante */}
            {exibirMensagem && (
                <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl border border-green-600 animate-bounce">
                    <span className="font-bold">✓</span> Perfil salvo com sucesso!
                </div>
            )}

            <h1 className="text-xl font-semibold text-slate-700">Configurações de Perfil</h1>
            
            <button 
                onClick={() => setExibirMensagem(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-md transition-colors shadow-lg active:scale-95"
            >
                Salvar Perfil
            </button>
        </div>
    )
}