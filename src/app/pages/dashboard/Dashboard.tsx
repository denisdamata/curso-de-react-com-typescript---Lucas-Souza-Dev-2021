import { useRef } from "react";
import { Link } from "react-router-dom";

export const Dashboard = () => {
	const counterRef = useRef(0); // Simples contador usando `useRef` sem renderização. 

	const printNumber = (number: number) => {
		console.log(number);
	}

	return(
		<div>
			<h1>Dashboard</h1>
			<Link to="/entrar">Login</Link>
			<button 
				onClick={() => {
					counterRef.current++;
					printNumber(counterRef.current)
				}}>
				Somar	
			</button>
		</div>
	);
}