import Aluno from "./components/Aluno"
import Dados from "./components/Dados"
import Treinamento from "./components/Treinamento"
import Curso from "./components/Curso"

const App = () => {
  return (
    // fragments
    <>
    <Aluno nome="Fiap" idade="30"/>
    <Dados usuario="teste" email= "teste@email.com"/>
    <Treinamento id="RM572842" nome="Matheus Tamataya" email="gamescraft@gmail.com" tel="1191234-5678"/>
    <Curso id="RM569300" nome="Vinycius Lu" desc="Engenharia de Software" local="Fiap" data="18/08/2026"/>

    </>
  )
}

export default App
