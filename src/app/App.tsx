// import React from 'react';
// import logo from './logo.svg';
// import './App.css';

import { RoutesComponent } from "./routes";
import { UsuarioLogadoProvider } from "./shared/contexts";

// function App() { // Função tradicional original do template removida, porque o VS Code não dá sugestão de importação para funções tradicionais.
export const App = () => { // Função seta.
  return (
    <UsuarioLogadoProvider>
      <RoutesComponent />
    </UsuarioLogadoProvider>
  );
}

// export default App; // Da função tradicional que foi removida. 
