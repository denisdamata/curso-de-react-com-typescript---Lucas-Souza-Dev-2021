import { createContext, useCallback, useEffect, useState } from "react";

interface IUsuarioLogadoContextData {
	nomeDeUsuario: string;
	logout: () => void;
}

interface IUsuarioLogadoProviderProps { // Tem que tipar o 'React.FC' depois do React 18 para usar o 'children'.
	children: React.ReactNode;
}

export const UsuarioLogadoContext = createContext<IUsuarioLogadoContextData>({} as IUsuarioLogadoContextData); // Este 'as' é só um hack pro TS achar que não é um objeto vazio.

// Componente que encapsula o 'context' para ser compartilhado.
export const UsuarioLogadoProvider: React.FC<IUsuarioLogadoProviderProps> = ({ children }) => {

	const handleLogout = useCallback(() => {
		console.log("Executou logout.");
	}, []);

	const [nome, setNome] = useState('Lucas'); // Passando um 'useState' no contexto, também. Começa com 'Lucas' e depois de 2 segundos vira João.
	//setNome('Lucas');
	useEffect(() => {
		setTimeout(() => {
			setNome('João');
		}, 2000);
	});

	return (
		<UsuarioLogadoContext.Provider value={{ nomeDeUsuario: nome, logout: handleLogout }}>
			{children}
		</UsuarioLogadoContext.Provider>
	);
}

// Depois do context pronto, pra compartilhar com todas as páginas é só ir no App.tsx e encapsular todas as rotas como filho. 