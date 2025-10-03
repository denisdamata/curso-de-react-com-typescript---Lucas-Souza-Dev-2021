// `routes` estabelece a conexão entre as páginas do site.
// O arquivo `index` de `routes` foi renomeado para `.jsx`.
// SPA é "Single Page Application". O React foi feito para sites de apenas uma página, tudo ocorre dentro de `index.html` da pasta `public` em `body` -> `div id="root"` (tag root). Todas as páginas são redenrizadas dentro deste arquivo pelo JavaScript, ele destroi uma página e cria outra no lugar, é assim que um SPA funciona.
// Devido ao React ser SPA, ele não tem as rotas nativamente, então é necessário instalar o React Router DOM para ter as rotas nele:
// yarn add react-router-dom
// yarn add -D @types/react-router-dom # React Router DOM pro TypeScript. `-D` é dependência somente para desenvolvimento

import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom";
import { Dashboard, Login } from "../pages";

export const RoutesComponent = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/pagina-inicial" element={<Dashboard />} />
				<Route path="/entrar" element={<Login/>}/>
				<Route path="*" element={<Navigate to="/pagina-inicial" />} />
			</Routes>
		</BrowserRouter>
	);
};
