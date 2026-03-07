/*O Contador Clássico: Crie um botão que, ao ser clicado, some +1 em um número na tela usando useState.
 E use o useEffect para outras funções*/

import segredo from '../assets/teste.jpg';
import { useState, useEffect } from 'react'

export function Exercicio6() {

    const [contador, setContador] = useState(0);
    const [chegou10, setChegou10] = useState(false);
    const [exibirImagem, setExibirImagem] = useState(false);

    //setContador vai levar ate contador a informacao de q ele vai ser ele +1
    const contar = () => setContador(contador + 1)

    //setContador vai levar a informacao q agora ele mudou pra 0
    const zerar = () => {
        setContador(0)
        //garante q a imagem suma 100% junto ao zerar
        setExibirImagem(false)
    }

    //gatilho para quando o contador chegar no 10 ele renderizar a mensagem na
    //  tela/console e quando for diferente de 10 ele renderizar a mensagem no console
    useEffect(() => {
        setChegou10(contador === 10)

        if (contador !== 10) {
            console.log("Contador:", contador);
        } else {
            console.log("O usuário achou o número")
        }
    }, [contador])


    /*outra forma de gatilho para renderizar a msg no console quando chegou10 for true
   useEffect(() =>{
       if(chegou10){
           console.log("O usuário achou o número")
       }
   },[chegou10])*/


    //gatilho para fazer a imagem sumir após 5 segundos quando for ativada
    useEffect(() => {
        if (exibirImagem) {
            const timer = setTimeout(() => {
                setExibirImagem(false)
            }, 5000)
            return () => clearTimeout(timer)
        }
    }, [exibirImagem])


    //outra forma de fazer a mensagem ser renderizada
    /*let elementoMensagem;

    if(chegou10){
    elementoMensagem = <h1 className='green'>ACHOOOU</h1>
    } else {
    elementoMensagem = <h1 className='red'>PROCURE O NÚMERO MÁGICO</h1>
    }

    return (
        <div>
        ...
         {elementoMensagem}
        </div>
    )*/


    return (
        <div>
            <h1>{contador}</h1>
            <button className='border' onClick={contar}>Aumentar</button>
            <button className='border' onClick={zerar}>Zerar</button>

            <h1 style={{ color: chegou10 ? 'green' : 'red' }}>
                {chegou10 ? "ACHOOU!" : "PROCURE O NÚMERO CERTO"}
            </h1>

            {/* O botão de prêmio só aparece se o contador for 10 */}
            {chegou10 && (
                <button className='border' onClick={() => setExibirImagem(true)}>
                    ??
                </button>
            )}

            {/* A imagem aparece se o estado exibirImagem for true */}
            {exibirImagem && (
                <img src={segredo} alt="Julius" className="w-64" />
            )}
        </div>
    )
}