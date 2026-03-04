/*Exercício 1: Validador de Segurança em Tempo Real
Contextualização: Você está desenvolvendo o módulo de cadastro da startup "SafeLogin".
 A empresa exige que o usuário receba um feedback visual imediato sobre a força da sua senha enquanto digita.
Desafio: Crie um campo de input para a senha. 
Utilize o useEffect para monitorar o estado dessa senha. 
Sempre que a senha mudar, o efeito deve verificar o comprimento: se for menor que 6
 caracteres, exiba uma mensagem "Senha Fraca" (cor vermelha); se for entre 6 e 10, 
 "Senha Média" (amarela);
 e acima de 10, "Senha Forte" (verde).*/



import { useState, useEffect } from 'react'

export function Exercicio2() {
  const [mensagem, setMensagem] = useState('')
  const [senha, setSenha] = useState('')
  const [nivel, setNivel] = useState('')

  useEffect(() => {


    if (senha.length === 0) {
      setMensagem(<span className="text-black">Digite sua senha</span>);
    }
    else if (senha.length < 6) {
      setMensagem("Senha fraca")
      setNivel(1)

    } else if (senha.length <= 10) {
      setMensagem("Senha média")
      setNivel(2)

    } else {
      setMensagem("Senha forte")
      setNivel(3)
    }
  }, [senha]);

  const ajustarCor = () => {
    if (nivel === 1) return ("text-red-500")
    if (nivel === 2) return ("text-yellow-500")
    if (nivel === 3) return ("text-green-500")
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-blue-200 gap-4">

      {/* Título fora da caixa para manter o padrão */}


      <div className="w-full max-w-md flex flex-col items-center gap-6 p-10 bg-blue-500/90 rounded-2xl shadow-2xl border border-blue-800">

        <h3 className="text-white font-semibold text-xl underline decoration-blue-300">
          Acessando o useEffect
        </h3>

        <div className="w-full flex flex-col gap-2">

          <input
            type="password"
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Sua senha aqui..."
            /* Ajustei o ring para 4 e adicionei w-full para preencher a caixa */
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-4 focus:ring-blue-300 transition-all shadow-inner"
          />
        </div>

        {/* O parágrafo agora usa as suas funções originais de cor e mensagem */}
        <div className="bg-white/10 px-4 py-2 rounded-lg w-full text-center border border-white/20">
          <p className={`text-base font-bold uppercase tracking-widest ${ajustarCor(nivel)}`}>
            {mensagem}
          </p>
        </div>

      </div>
    </div>



  );
}


