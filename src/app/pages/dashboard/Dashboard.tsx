import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useUsuarioLogado } from "../../shared/hooks/UseUsuarioLogado";

export const Dashboard = () => {
	const counterRef = useRef(0); // Simples contador usando `useRef` sem renderização. 

	const printNumber = (number: number) => {
		console.log(number);
	}

	// Consumindo o contexto 
	const { nomeDeUsuario, logout } = useUsuarioLogado();

	// Exemplo de lista com verificação
	const [lista, setLista] = useState<string[]>(["Item 1", "Banana", "Carlinhos Maia"]);
	const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => { // A tipagem desta função é a mesma de `onKeyDown`, que pode ser obtida deixando o cursor do mouse sobre a função. O autor do vídeo usa um `useCallback` aqui, mas por quê? 
		if (event.key === "Enter") {
			const newElementLista = event.currentTarget.value
			event.currentTarget.value = '' // Limpa o INPUT. 
			if (newElementLista.trim().length > 0) {
				// setLista([...lista, newElementLista]); // Pode fazer um `push` também, se quiser. 
				// setLista((oldLista) => { return [...oldLista, newElementLista] }); // `oldLista` é uma variável local que pode ter qualquer nome. O SET do STATE `lista`, por padrão, entende que posse está passando como argumento a lista anterior. Este método, de usar uma função pro SET é uma forma mais segura que permite vários SETs dentro do mesmo bloco. 
				setLista((oldLista) => { // SET seguro mais verificação de duplicidade. 
					if (oldLista.includes(newElementLista)) { // Evita elemento duplicado (se for de interesse). 
						return oldLista; // Não faz nada, mas precisa retornar a lista anterior. 
					}
					return [...oldLista, newElementLista];
				});
			}
		}
	};

	return (
		<div>
			<h1>Dashboard</h1>
			<p>{nomeDeUsuario}</p>
			<Link to="/entrar">Login</Link>
			<button
				onClick={() => {
					counterRef.current++;
					printNumber(counterRef.current)
				}}>
				Somar
			</button>
			<button
				onClick={logout}>Logout
			</button>
			<div>
				<p>Exemplo de lista</p>
				<input onKeyDown={handleInputKeyDown} />
				<ul>
					{lista.map((value) => {
						return <li key={value}>{value}</li> // O `key` em lista é necessário e deve ser único para cada elemento. Também tem o `index`, mas como cada `value` é único, podemos usar `value` como `key`, neste caso.
					})
					}
				</ul>
			</div>
		</div>
	);
}