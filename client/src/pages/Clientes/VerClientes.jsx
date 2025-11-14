//Importando componentes do bootstrap
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import { BsSearch } from "react-icons/bs"

//Improtando hook dos clientes
import {useListaClientes, useDeletaClientes} from "../../hooks/useClientes"

//Importanto o link para ir para outra página
import { Link } from "react-router-dom"

import { useState } from "react";



const VerClientes = () => {
  //variavel para armazenar a lista de clientes
const clientes = useListaClientes();

  //importando a função de deletar cliente
const { deletarCliente } = useDeletaClientes();

  //Função para requisitar a exclusão do cliente
const handleDelete = async (idCliente, nome)=>{
    if(confirm(`Deseja realmente excluir o cliente ${nome}?`)){
      const deletado = await deletarCliente(idCliente)
      alert(`Cliente ${nome} deletado com sucesso!`)
      window.location.reload()
    }
  }

  //parte de filtros

  //Variaveis para os filtros
  const [buscaNome, setBuscaNome] = useState("")
  const [buscaTipo, setBuscaTipo] = useState("")

  const clientesFiltrados = clientes.filter((cli) => {
    //Verifica se o que está na caixinha tem semelhança com algum nome de cliente
    const nomeCorresponde = cli.nome.toLowerCase().includes(buscaNome.toLowerCase())

    const tipoCorresponde = buscaTipo
    ? cli.tipo?.toLowerCase() === buscaTipo.toLowerCase(): true

    return nomeCorresponde &&  tipoCorresponde
  })

 
  return (
    <div>
      <h1 className="text-center"> Ver Clientes </h1>

      {/* INICIO FILTRO */}
      <div className="w-75 mx-auto d-flex justify-content-center gap-2 flex-wrap">
        {/* Caixinha */}
          <InputGroup className="mb-3" style={{maxWidth:"400px"}}>
            <Form.Control
              placeholder="Procuro um Cliente"
              value={buscaNome}
              onChange={ (e) => setBuscaNome(e.target.value)}
            >

            </Form.Control>
            <Button variant="primary" id="botao-filtrar">
                <BsSearch /> Pesquisar
            </Button>
          </InputGroup>
        {/* Select */}
          <DropdownButton id="dropdown-categoria" title={buscaTipo || "Todas as categorias"} variant="secondary" className="mb-3">
            <Dropdown.Item onClick={()=> setBuscaTipo("")}>Todas</Dropdown.Item>
            <Dropdown.Item onClick={()=> setBuscaTipo("PF")}>PF</Dropdown.Item>
            <Dropdown.Item onClick={()=> setBuscaTipo("PJ")}>PJ</Dropdown.Item>
          </DropdownButton>
      </div>

      {/* FIM FILTRO */}

      {/* INICIO TABELA */}
        <Table striped bordered hover>
          {/* cABEÇALHO DA TABELA */}
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome Completo</th>
              <th>Email</th>
              <th>Documento</th>
              <th>Tipo</th>
              <th>Telefone</th>
              <th>Cidade</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          {/* CORPO DA TABELA */}
          <tbody>
            {
              clientes.length > 0 ?
              (
                clientes.map( (cli) => (
                  <tr key={cli.id}>
                    <td>{cli.id}</td>
                    <td>{cli.nome}</td>
                    <td>{cli.email}</td>
                    <td>{cli.documento}</td>
                    <td>{cli.tipo}</td>
                    <td>{cli.telefone}</td>
                    <td>{cli.endereco.cidade}</td>
                    <td>{cli.status}</td>
                    <td>
                      {/* Editar */}
                      <Button as={Link} to={`/clientes/editar/${cli.id}`} size="sm" variant="warning" className="mx-2">
                        Editar
                      </Button>

                      <Button size="sm" variant="danger" className="mx-2" onClick={ () => {handleDelete(cli.id, cli.nome)}}>
                        Excluir
                      </Button>
                    </td>
                  </tr>
                ))
              )
              :
              //Caso não haja clientes na lista
              (
                <tr>
                  <td colSpan={9} className="text-center">Nenhum cliente encontrado</td>
                </tr>
              )
            }
          </tbody>
        </Table>
      {/* FIM TABELA */}
    </div>
  );
};

export default VerClientes;
