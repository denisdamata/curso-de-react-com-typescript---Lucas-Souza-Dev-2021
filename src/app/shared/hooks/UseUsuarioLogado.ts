// Sem HTML, por isto este arquivo é apenas um TS.
// O React hook customizado é só uma função que contém um React Hook. 

import { useContext } from "react"
import { UsuarioLogadoContext } from "../contexts";

export const useUsuarioLogado = () => {
	return useContext(UsuarioLogadoContext);
}