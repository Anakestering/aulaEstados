/*Exercício 2: Sincronizador de Título da Aba (SEO Dinâmico)
Contextualização: No sistema de gestão de tarefas "TaskMaster", é importante que o usuário saiba qual tarefa está editando mesmo se estiver em outra aba do navegador.
Desafio: Crie um input onde o usuário digita o "Nome da Tarefa".
 Implemente um useEffect que monitore esse estado e atualize o document.title
  (o título da aba do navegador) para: "Editando: [Nome da Tarefa]". 
  Se o input estiver vazio, o título 
deve voltar para "TaskMaster - Início".*/ 

import { useState, useEffect } from 'react'

export function Exercicio1() {

    const [tarefa, setTarefa] = useState('')

    useEffect(() => {
        /*1 - If tradicional*/
        /*if (tarefa) {
            document.title = `Editando: ${tarefa}`
        } else {
            document.title = `Exercicios aula 3 - início`
        }*/

        /*2 - Opção com operador ternário*/
        document.title = tarefa ? `Editando: ${tarefa}` : 'Exercicios aula 3 - início'

    }, [tarefa])


    return (
        <div>
            <div className="flex flex-col justify-center items-center h-screen bg-blue-200">
                <div className='w-full max-w-md flex flex-col items-center gap-4 p-2 bg-blue-300/90 rounded-xl shadow-xl "'>
                    <div className='flex flex-col items-center gap-4 p-2 bg-blue-500/90 rounded-xl shadow-2xl"'>
                        <h2>Exercicio 2</h2>
                    </div>
                </div>
                <div className="w-full max-w-md flex flex-col items-center gap-4 p-8 bg-blue-500/90 rounded-xl shadow-2xl ">

                    <label>Digite o nome da tarefa</label>
                    <input type='text' className=" border rounded-md px-7 py-1 outline-none focus:ring-10 focus:ring-blue-300"
                        onChange={(e) => setTarefa(e.target.value)}
                    />
                </div>
            </div>
        </div>
    )
}