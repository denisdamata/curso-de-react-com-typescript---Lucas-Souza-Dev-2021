// Este hook customizado aqui é só pra evitar duas linhas de importação em todos os arquivos que consomem este contexto, somente isto.
// Um React hook customizado é só uma função que contém um React Hook.
// Sem HTML, por isto este arquivo é apenas um TS.

import { useContext } from "react";
import { UsuarioLogadoContext } from "../contexts";

export const useUsuarioLogado = () => {
  return useContext(UsuarioLogadoContext);
};
