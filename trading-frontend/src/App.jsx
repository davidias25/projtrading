import React, { useState, useEffect } from 'react';
import { UserPlus, Landmark, Briefcase, ArrowUpCircle, ArrowDownCircle, DollarSign, MapPin, Phone, Ship, Globe } from 'lucide-react';

function App() {
  const [abaAtiva, setAbaAtiva] = useState('clientes');
  
  // Estados de Dados
  const [clientes, setClientes] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [operacoes, setOperacoes] = useState([]);

  // Estados de Formulário
  const [novoCliente, setNovoCliente] = useState({ nomeRazaoSocial: '', cnpj: '', endereco: '', telefone: '' });
  const [novaMovimentacao, setNovaMovimentacao] = useState({ clienteId: '', valor: '', tipo: 'ENTRADA', observacao: '' });
  const [novaOperacao, setNovaOperacao] = useState({ clienteId: '', tipo: 'IMPORTACAO', dataEmbarque: '', descricao: '' });

  useEffect(() => {
    buscarClientes();
    buscarMovimentacoes();
    buscarOperacoes();
  }, []);

  const buscarClientes = async () => {
    const res = await fetch('http://localhost:8080/api/clientes');
    setClientes(await res.json());
  };

  const buscarMovimentacoes = async () => {
    const res = await fetch('http://localhost:8080/api/movimentacoes');
    setMovimentacoes(await res.json());
  };

  const buscarOperacoes = async () => {
    const res = await fetch('http://localhost:8080/api/operacoes');
    setOperacoes(await res.json());
  };

  const salvarCliente = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:8080/api/clientes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(novoCliente)
    });
    setNovoCliente({ nomeRazaoSocial: '', cnpj: '', endereco: '', telefone: '' });
    buscarClientes();
    alert("Cliente salvo!");
  };

  const salvarMovimentacao = async (e) => {
    e.preventDefault();
    const payload = {
      cliente: { id: novaMovimentacao.clienteId },
      valor: parseFloat(novaMovimentacao.valor),
      tipo: novaMovimentacao.tipo,
      observacao: novaMovimentacao.observacao
    };
    await fetch('http://localhost:8080/api/movimentacoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setNovaMovimentacao({ clienteId: '', valor: '', tipo: 'ENTRADA', observacao: '' });
    buscarMovimentacoes();
    alert("Financeiro registrado!");
  };

  const salvarOperacao = async (e) => {
    e.preventDefault();
    const payload = {
      cliente: { id: novaOperacao.clienteId },
      tipo: novaOperacao.tipo,
      dataEmbarque: novaOperacao.dataEmbarque,
      descricao: novaOperacao.descricao
    };
    await fetch('http://localhost:8080/api/operacoes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    setNovaOperacao({ clienteId: '', tipo: 'IMPORTACAO', dataEmbarque: '', descricao: '' });
    buscarOperacoes();
    alert("Operação de logística registrada!");
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
      
      {/* MENU PRINCIPAL */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', backgroundColor: '#fff', padding: '1rem 2rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Briefcase size={32} color="#1e3a8a" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1e3a8a', margin: 0 }}>TRADING WEB</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => setAbaAtiva('clientes')} 
            style={{ padding: '0.6rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', backgroundColor: abaAtiva === 'clientes' ? '#1e3a8a' : '#eee', color: abaAtiva === 'clientes' ? '#fff' : '#333' }}
          >
            Clientes
          </button>
          <button 
            onClick={() => setAbaAtiva('financeiro')} 
            style={{ padding: '0.6rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', backgroundColor: abaAtiva === 'financeiro' ? '#1e3a8a' : '#eee', color: abaAtiva === 'financeiro' ? '#fff' : '#333' }}
          >
            Financeiro
          </button>
          <button 
            onClick={() => setAbaAtiva('logistica')} 
            style={{ padding: '0.6rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', backgroundColor: abaAtiva === 'logistica' ? '#1e3a8a' : '#eee', color: abaAtiva === 'logistica' ? '#fff' : '#333' }}
          >
            Logística (Imp/Exp)
          </button>
        </div>
      </header>

      {/* ABA CLIENTES */}
      {abaAtiva === 'clientes' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#1e3a8a' }}><UserPlus /> Novo Cliente</h2>
            <form onSubmit={salvarCliente} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input required placeholder="Razão Social" value={novoCliente.nomeRazaoSocial} onChange={(e) => setNovoCliente({...novoCliente, nomeRazaoSocial: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input required placeholder="CNPJ" value={novoCliente.cnpj} onChange={(e) => setNovoCliente({...novoCliente, cnpj: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input placeholder="Endereço Completo" value={novoCliente.endereco} onChange={(e) => setNovoCliente({...novoCliente, endereco: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input placeholder="Contato (Número com DDD)" value={novoCliente.telefone} onChange={(e) => setNovoCliente({...novoCliente, telefone: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button type="submit" style={{ padding: '0.75rem', backgroundColor: '#16a34a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar Cliente</button>
            </form>
          </section>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#1e3a8a' }}><Landmark size={20} /> Clientes Cadastrados</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {clientes.map(c => (
                <div key={c.id} style={{ padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '4px', backgroundColor: '#f9fafb' }}>
                  <strong style={{ fontSize: '1.1rem', color: '#111827' }}>{c.nomeRazaoSocial}</strong>
                  <div style={{ fontSize: '0.85rem', color: '#4b5563', marginTop: '0.25rem' }}>CNPJ: {c.cnpj}</div>
                  {c.endereco && <div style={{ fontSize: '0.875rem', color: '#374151', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} color="#6b7280" /> {c.endereco}</div>}
                  {c.telefone && <div style={{ fontSize: '0.875rem', color: '#374151', marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={14} color="#6b7280" /> {c.telefone}</div>}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ABA FINANCEIRO */}
      {abaAtiva === 'financeiro' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e3a8a' }}><DollarSign /> Novo Lançamento</h2>
            <form onSubmit={salvarMovimentacao} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <select required value={novaMovimentacao.clienteId} onChange={(e) => setNovaMovimentacao({...novaMovimentacao, clienteId: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                <option value="">Selecione o Cliente...</option>
                {clientes.map(c => <option key={c.id} value={c.id}>{c.nomeRazaoSocial}</option>)}
              </select>
              <select value={novaMovimentacao.tipo} onChange={(e) => setNovaMovimentacao({...novaMovimentacao, tipo: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                <option value="ENTRADA">Faturamento (Entrada)</option>
                <option value="SAIDA">Custo / Imposto (Saída)</option>
              </select>
              <input required type="number" step="0.01" placeholder="Valor (R$)" value={novaMovimentacao.valor} onChange={(e) => setNovaMovimentacao({...novaMovimentacao, valor: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input required placeholder="Observação (Ex: DUIMP, Frete, etc)" value={novaMovimentacao.observacao} onChange={(e) => setNovaMovimentacao({...novaMovimentacao, observacao: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button type="submit" style={{ padding: '0.75rem', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Registrar Movimentação</button>
            </form>
          </section>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#1e3a8a' }}>Histórico Geral</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {movimentacoes.map(mov => (
                <div key={mov.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderRadius: '4px', backgroundColor: mov.tipo === 'ENTRADA' ? '#f0fdf4' : '#fef2f2', border: `1px solid ${mov.tipo === 'ENTRADA' ? '#bbf7d0' : '#fecaca'}` }}>
                  <div>
                    <strong>{mov.observacao}</strong>
                    <div style={{ fontSize: '0.875rem', color: '#4b5563', marginTop: '0.25rem' }}>
                      Cliente: {mov.cliente ? (mov.cliente.nomeRazaoSocial || `ID: ${mov.cliente.id}`) : "Não identificado"}
                    </div>
                  </div>
                  <strong style={{ color: mov.tipo === 'ENTRADA' ? '#16a34a' : '#dc2626', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {mov.tipo === 'ENTRADA' ? <ArrowUpCircle size={16}/> : <ArrowDownCircle size={16}/>}
                    R$ {mov.valor ? mov.valor.toFixed(2) : "0.00"}
                  </strong>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ABA LOGÍSTICA */}
      {abaAtiva === 'logistica' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Globe /> Novo Registro de Carga</h2>
            <form onSubmit={salvarOperacao} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <select required value={novaOperacao.clienteId} onChange={(e) => setNovaOperacao({...novaOperacao, clienteId: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                <option value="">Selecione o Cliente...</option>
                {clientes.map(c => <option key={c.id} value={c.id}>{c.nomeRazaoSocial}</option>)}
              </select>
              <select value={novaOperacao.tipo} onChange={(e) => setNovaOperacao({...novaOperacao, tipo: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }}>
                <option value="IMPORTACAO">🚢 Importação</option>
                <option value="EXPORTACAO">✈️ Exportação</option>
              </select>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <label style={{ fontSize: '0.85rem', color: '#666' }}>Data de Embarque:</label>
                <input required type="date" value={novaOperacao.dataEmbarque} onChange={(e) => setNovaOperacao({...novaOperacao, dataEmbarque: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              </div>
              <input placeholder="Descrição (Ex: Carga de Peças, 40ft Container)" value={novaOperacao.descricao} onChange={(e) => setNovaOperacao({...novaOperacao, descricao: e.target.value})} style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '4px' }} />
              <button type="submit" style={{ padding: '0.75rem', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar Operação</button>
            </form>
          </section>
          <section style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#1e3a8a' }}>Acompanhamento de Embarques</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {operacoes.map(op => (
                <div key={op.id} style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', borderLeft: `6px solid ${op.tipo === 'IMPORTACAO' ? '#3b82f6' : '#f59e0b'}` }}>
                  <div style={{ display: 'flex', System: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{op.tipo}</strong>
                    <span style={{ fontSize: '0.85rem', color: '#666' }}>Embarque: {op.dataEmbarque}</span>
                  </div>
                  <div style={{ marginTop: '0.5rem', color: '#444' }}>Cliente: <strong>{op.cliente?.nomeRazaoSocial || 'Não identificado'}</strong></div>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.25rem' }}>Obs: {op.descricao}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

    </div>
  );
}

export default App;