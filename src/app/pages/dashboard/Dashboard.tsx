import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useUsuarioLogado } from "../../shared/hooks/UseUsuarioLogado";
import { IListItem, TarefasService } from "../../shared/services/api/tarefas/TarefasService";
import { ApiException } from "../../shared/services/api/ApiException";

export const Dashboard = () => {
	const counterRef = useRef(0); // Simples contador usando `useRef` sem renderização. 

	const printNumber = (number: number) => {
		console.log(number);
	}

	// Consumindo o contexto 
	const { nomeDeUsuario, logout } = useUsuarioLogado();

	// Exemplo de lista com verificação
	const [lista, setLista] = useState<IListItem[]>([]);

	// Pega o maior ID de STATE e acrescenta 1 pra formar o próximo ID.
	const getNextId = () => {
		if (lista.length === 0) { return "1" } // Bug: verifica se a lista não está vazia
		const maxId = Math.max(...lista.map(item => parseInt(item.id, 10)));
		return (maxId + 1).toString();
	};

	const handleInputKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => { // A tipagem desta função é a mesma de `onKeyDown`, que pode ser obtida deixando o cursor do mouse sobre a função. O autor do vídeo usa um `useCallback` aqui, mas por quê? 
		if (event.key === "Enter") {
			const newElementLista = { id: getNextId(), value: event.currentTarget.value, isCompleted: false } // Novos objetos são falsos por padrão.
			event.currentTarget.value = '' // Limpa o INPUT. 
			if (newElementLista.value.trim().length > 0) {
				// setLista([...lista, newElementLista]); // Pode fazer um `push` também, se quiser. 
				// setLista((oldLista) => { return [...oldLista, newElementLista] }); // `oldLista` é uma variável local que pode ter qualquer nome. O SET do STATE `lista`, por padrão, entende que posse está passando como argumento a lista anterior. Este método, de usar uma função pro SET é uma forma mais segura que permite vários SETs dentro do mesmo bloco. 
				// setLista((oldLista) => {
				// 	if (oldLista.some((iListItem) => iListItem.value === newElementLista.value)) {
				// 		return oldLista; // Não faz nada, mas como você invocou o `setLista`, você precisa retornar algo. 
				// 	}
				// 	return [...oldLista, newElementLista];
				// });
				// Refatoração: tirada a lógica de verificação de duplicidade pra fora do SET STATE pra facilitar a implementação da interação com o servidor pra acrescentar nova tarefa. 
				const exists = lista.some((iListItem) => iListItem.value === newElementLista.value); // Evita elemento duplicado (se for de interesse). `some` é mais complicado que `includes`, `includes` funciona com lista de strings, mas não com lista de objetos. Neste caso, temos que usar o `some`.  
				if (!exists) {
					// setLista((oldLista) => [...oldLista, newElementLista]); // Sem servidor é só isto, só atualiza o STATE e remove o `TarefasService` abaixo. 
					TarefasService.create(newElementLista) // Envia
						.then((result) => { // Resposta, semehante ao `getAll`. 
							if (result instanceof ApiException) {
								alert(result.message)
							} else { // Se deu certo o envio, então atualiza o STATE. 
								setLista((oldLista) => [...oldLista, newElementLista]); // SET seguro, passa a lista anterior para garantir STATE atualizado. 
							}
						})

				}
			}
		}
	};

	// O click na checkbox precisa ser passado para o STATE para dar efeito, caso contrário o efeito é apenas visual. 
	const handleListaCheckbox = (listItemId: string) => {

		// Atualizar servidor, só a checkbox. 
		const tarefaToUpdate = lista.find((itarefa) => { return itarefa.id === listItemId });
		if (!tarefaToUpdate) return; // Os dados do STATE não é o mesmo do banco de dados do servidor, logo, pode acontecer do `tarefaToUpdate` ser `undefined` e a negação dele retorna `true`.
		TarefasService.updateById(listItemId, {
			...tarefaToUpdate, isCompleted: !tarefaToUpdate.isCompleted
		}) // Envia
			.then((result) => { // Se der certo, retonar o mesmo que foi enviado, uma tarefa atualizada (somente o checkbox).
				if (result instanceof ApiException) {
					alert(result.message)
				} else {
					setLista(
						(oldLista) => {
							return oldLista.map(
								(oldListaItem) => {
									if (oldListaItem.id === listItemId) {
										// return { ...oldListaItem, isCompleted: !oldListaItem.isCompleted }; // Antes de usar o servidor, atualiza o STATE direto.
										return result;
									};
									return oldListaItem;
								}
							)
						}
					)
				}
			})
	}

	// Pegando os dados via API do servidor.
	useEffect(() => {
		TarefasService.getAll().then((result) => {
			if (result instanceof ApiException) {
				alert(result.message)
			} else {
				setLista(result)
			}
		})
	}, []) // Tem que colocar a lista vazia pra rodar só no começo.

	// Deletar no servidor é parecido com atualizar e mais simples.
	const handleDeleteClick = (listItemId: string) => {

		TarefasService.deleteById(listItemId) // Envia
			.then((result) => { // Se der certo, retonar `undefined`.
				if (result instanceof ApiException) {
					alert(result.message)
				} else {
					setLista(
						(oldLista) => {
							return oldLista.filter( // `filter` retorna tudo que for `true` e somente.
								oldListaItem => oldListaItem.id !== listItemId
							)
						}
					)
				}
			})
	}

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
					{lista.map((listItem) => {
						// return <li key={listItem.value}> {/* O `key` em lista é necessário e deve ser único para cada elemento. Também tem o `index`, mas como cada `value` é único, podemos usar `value` como `key`, neste caso.*/}
						return <li key={listItem.id}> {/* Como a gente implementou o ID para lidar com o backend, então vamos usar ele, que por definição geral deve ser único*/}
							<input
								type="checkbox"
								checked={listItem.isCompleted}
								onChange={() => handleListaCheckbox(listItem.id)}
							/>  {/* `checked` é só para garantir que o visual da checkbox seja basseado no STATE */}
							{listItem.value}
							<button onClick={() => handleDeleteClick(listItem.id)}>Apagar</button>
						</li>
					})
					}
				</ul>
				<p>Itens selecionados: {lista.filter((listItem) => listItem.isCompleted).length}</p>
			</div>
		</div>
	);
}