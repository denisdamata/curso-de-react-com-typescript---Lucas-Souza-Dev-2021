import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export const Login = () => { // Devido ao `onChange` toda vez que uma letra é adicionada ao formulário todo esse código é executado.

	const navigate = useNavigate();
	const handleClick = () => {
		navigate('/pagina-inicial');
	}
	const [email, setEmail] = useState('');
	const [senha, setSenha] = useState('');
	const handleEnter = useCallback(() => {
		console.log("Executou 'useCallback'");
		console.log(email, senha)
	}, [email, senha]);

	useEffect(() => { // `useEffect` é um hook, ele serve para esta função ser executada apenas uma vez na inicialização da página.
		if (window.confirm('Você é homem?')){
			console.log('Homem');
		}else{
			console.log('Mulher')
		}
	}, []);

	useEffect(() => { // `useEffect` também pode ser usado para executar toda hora uma função específica.
		console.log("Executou 'useEffect'");
		console.log(email); 
	}, [email]);
	useEffect(() => { 
		console.log("Executou 'useEffect'");
		console.log(senha);
	}, [senha]);

	const emailLength = useMemo(() => {
		console.log("Executou o 'useMemo'");
		return email.length;
	}, [email.length]);

	return (
		<div>
			<h1>Login</h1>
			<p>Quantidade de caracteres do email: {emailLength}</p>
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