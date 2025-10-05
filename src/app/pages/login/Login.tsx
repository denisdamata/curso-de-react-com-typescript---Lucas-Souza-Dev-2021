import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { InputLogin } from "../dashboard/components/InputLogin";
import { ButtonLogin } from "../dashboard/components/ButtonLogin";
import { useUsuarioLogado } from "../../shared/hooks/UseUsuarioLogado";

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
		if (window.confirm('Você é homem?')) {
			console.log('Homem');
		} else {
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

	const emailLength = useMemo(() => { // `useMemo` exemplo. 
		console.log("Executou o 'useMemo'");
		return email.length;
	}, [email.length]);

	const inputPasswordRef = useRef<HTMLInputElement>(null); // `useRef` exemplo. Pega a referência de um elemento HTML.

	const { nomeDeUsuario, logout } = useUsuarioLogado();	

	return (
		<div>
			<h1>Login</h1>
			<p>{nomeDeUsuario}</p>
			<p>Quantidade de caracteres do email: {emailLength}</p>
			<form>
				{/* <label>
					<span>Email </span>
					<input
						value={email}
						onChange={e => setEmail(e.target.value)}
						onKeyDown={e => e.key === 'Enter' ? inputPasswordRef.current?.focus() : undefined} 
					/> {/* Usando 'useRef', apertou 'Enter', pula pro input da senha.
				</label> */}
				<InputLogin 
					label="Email: "
					value={email}
					onChange={newValue => setEmail(newValue)}
					onPressEnter={() => inputPasswordRef.current?.focus()}
				/>
				{/* <label>
					<span>Senha </span>
					<input
						value={senha}
						onChange={e => setSenha(e.target.value)}
						type="password"
						ref={inputPasswordRef} 
					/> {/*Pegando a referência usando `useRef`.
				</label> */}
				<InputLogin 
					label="Senha: "
					value={senha}
					type="password"
					onChange={newValue => setSenha(newValue)}
					ref={inputPasswordRef}
				/> {/*Perdeu `ref`, por enquanto, mas abstraiu os dois inputs em uma única componente.*/}
				{/* <button
					type="button"
					onClick={handleEnter}>
					Entrar 
				</button> {/*'button' é apenas para evitar submissão, evitar que a página recarregue e assim possamos ver a impressão no console.
				*/}
				<ButtonLogin type="button" onClick={handleEnter}>
					Entrar
				</ButtonLogin>
				<ButtonLogin type="button" onClick={handleEnter}>
					Cadastrar-se
				</ButtonLogin>
				<button 
					onClick={logout}>Logout
				</button>
			</form>
			<button onClick={handleClick}>Voltar</button>
		</div>
	);
}