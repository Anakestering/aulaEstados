/*Exercício 4: Monitor de Limite de Caracteres (Twitter Clone)
Contextualização: Na rede social "MicroBlog", os posts são limitados a 50 caracteres para garantir rapidez na leitura. 
O sistema deve alertar o usuário visualmente quando ele ultrapassar esse limite.
Desafio: Crie um campo textarea. Use o useEffect para monitorar o texto digitado. 
Sempre que ultrapassar 50 caracteres, altere o estado de uma variável limiteExcedido para true. 
Quando isso acontecer, a borda da
 textarea deve ficar vermelha e um aviso "Limite excedido!" deve ser renderizado.*/



 import { useState, useEffect } from 'react'


export function Exercicio4() { 
     // 1. Estados: um para o texto e outro para o aviso de limite
    const [texto, setTexto] = useState("");
    const [limiteExcedido, setLimiteExcedido] = useState(false);

    // 2. useEffect: Monitora a variável 'texto'
    useEffect(() => {
        if (texto.length > 50) {
            setLimiteExcedido(true);
        } else {
            setLimiteExcedido(false);
        }
    }, [texto]); // Toda vez que 'texto' mudar, ele roda essa lógica

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <h1 className="text-xl font-bold">Twitter Clone (Limite 50)</h1>

            {/* 3. Textarea com borda dinâmica baseada no estado */}
            <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="O que está acontecendo?"
                className={`w-80 h-32 p-3 border-4 rounded-lg outline-none transition-colors 
                    ${limiteExcedido ? 'border-red-500' : 'border-gray-300'}`}
            />

            {/* 4. Contador de caracteres e Aviso condicional */}
            <div className="flex flex-col items-center">
                <p className={limiteExcedido ? "text-red-600 font-bold" : "text-gray-600"}>
                    Caracteres: {texto.length} / 50
                </p>

                {limiteExcedido && (
                    <span className="text-red-500 text-sm mt-2 animate-pulse">
                        ⚠️ Limite excedido!
                    </span>
                )}
            </div>
        </div>
    );
}