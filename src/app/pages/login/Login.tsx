import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => {

	const navigate = useNavigate();
	const handleClick = () => {
		navigate('/pagina-inicial');
	}
	const [email, setEmail] = useState('');
	const [senha, setSenha] = useState('');
	const handleEnter = () => {
		console.log(email, senha);
	}

	return (
		<div>
			<p>Login</p>
			<form>
				<label>
					<span>Email </span>
					<input value={email} onChange={e => setEmail(e.target.value)}></input>
				</label>
				<label>
					<span>Senha </span>
					<input value={senha} onChange={e => setSenha(e.target.value)} type="password" ></input>
				</label>
				<button type="button" onClick={handleEnter}>Entrar </button> {/*'button' é apenas para evitar submissão, evitar que a página recarregue e assim possamos ver a impressão no console.*/} 
			</form>
			<button onClick={handleClick}>Voltar</button>
		</div>
	);
}