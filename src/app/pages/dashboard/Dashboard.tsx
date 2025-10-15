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

	// Exemplo de lista sem verificação
	const [lista, setLista] = useState<string[]>(["Item 1", "Banana", "Carlinhos Maia"]);
	const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => { // A tipagem desta função é a mesma de `onKeyDown`, que pode ser obtida deixando o cursor do mouse sobre a função. 
		if (event.key === "Enter") {
			const newElementLista = event.currentTarget.value
			setLista([...lista, newElementLista]);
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
						return <li>{value}</li> // Roda, mas tá faltando a `key`, que deve ser única para cada elemento. 
					})
					}
				</ul>
			</div>
		</div>
	);
}