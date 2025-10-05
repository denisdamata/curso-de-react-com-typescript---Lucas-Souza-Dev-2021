import { useRef } from "react";
import { Link } from "react-router-dom";
import { useUsuarioLogado } from "../../shared/hooks/UseUsuarioLogado";

export const Dashboard = () => {
	const counterRef = useRef(0); // Simples contador usando `useRef` sem renderização. 

	const printNumber = (number: number) => {
		console.log(number);
	}

	const { nomeDeUsuario, logout } = useUsuarioLogado();

	return(
		<div>
			<h1>Dashboard</h1>
			<p>{nomeDeUsuario}</p>
			<Link to="/entrar">Login</Link>
			<button 
				onClick={() => {
					counterRef.current++;
					printNumber(counterRef.current)}}>
				Somar	
			</button>
			<button 
				onClick={logout}>Logout
			</button>
		</div>
	);
}