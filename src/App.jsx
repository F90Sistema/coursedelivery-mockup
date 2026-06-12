import { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from "recharts";

const temas = {
  claro: {
    bg: "#F4F6FB", surface: "#FFFFFF", surfaceHover: "#F0F2FA",
    border: "#E2E6F0", accent: "#4F6EF7", accentLight: "#3A56E0",
    success: "#16A34A", warning: "#D97706", error: "#DC2626",
    info: "#0891B2",
    textPrimary: "#111827", textSecondary: "#4B5563", textMuted: "#9CA3AF",
    sidebar: "#1A1D27", sidebarText: "#ffffff90", sidebarActive: "#ffffff",
    chart: ["#4F6EF7", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"],
  },
  escuro: {
    bg: "#0F1117", surface: "#1A1D27", surfaceHover: "#22263A",
    border: "#2A2D3E", accent: "#4F6EF7", accentLight: "#6B87FF",
    success: "#22C55E", warning: "#F59E0B", error: "#EF4444",
    info: "#06B6D4",
    textPrimary: "#F1F3F9", textSecondary: "#8B90A7", textMuted: "#4B506B",
    sidebar: "#13151F", sidebarText: "#ffffff70", sidebarActive: "#ffffff",
    chart: ["#4F6EF7", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4"],
  },
};

const perfis = {
  admin: { label: "Administrador Moodle", permissoes: ["dashboard", "modelos", "delivery", "filas", "auditoria", "configuracoes"] },
  gestor: { label: "Gestor de Operações", permissoes: ["dashboard", "modelos", "delivery", "filas", "auditoria"] },
  producao: { label: "Produção Pedagógica", permissoes: ["dashboard", "modelos"] },
};

const navItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "modelos", label: "Modelos" },
  { id: "delivery", label: "Delivery" },
  { id: "filas", label: "Filas" },
  { id: "auditoria", label: "Auditoria" },
  { id: "configuracoes", label: "Configurações" },
];

const modelos = [
  {
    id: 1, nome: "Técnico em Administração", versao: "12062601",
    snapshot: "12/06/2026 14:28", status: "bloqueado", destinos: 12,
    secoes: 8, atividades: 42, tamanho: "245 MB", desatualizados: 3,
    recursos: { questionario: 12, tarefa: 18, pagina: 8, arquivo: 4, video: 5, url: 3 },
  },
  {
    id: 2, nome: "Técnico em Informática", versao: "10062601",
    snapshot: "10/06/2026 09:15", status: "ativo", destinos: 8,
    secoes: 6, atividades: 31, tamanho: "180 MB", desatualizados: 0,
    recursos: { questionario: 8, tarefa: 12, pagina: 6, arquivo: 3, video: 2, url: 0 },
  },
  {
    id: 3, nome: "Técnico em Enfermagem", versao: "08062602",
    snapshot: "08/06/2026 16:40", status: "bloqueado", destinos: 24,
    secoes: 10, atividades: 58, tamanho: "312 MB", desatualizados: 8,
    recursos: { questionario: 15, tarefa: 22, pagina: 12, arquivo: 6, video: 3, url: 0 },
  },
  {
    id: 4, nome: "Técnico em Contabilidade", versao: "05062601",
    snapshot: "05/06/2026 11:00", status: "ativo", destinos: 6,
    secoes: 5, atividades: 27, tamanho: "98 MB", desatualizados: 2,
    recursos: { questionario: 6, tarefa: 10, pagina: 7, arquivo: 2, video: 2, url: 0 },
  },
];

const versoesPorModelo = {
  1: [
    {
      versao: "12062601", data: "12/06/2026", autor: "admin",
      nota: "Atualização de conteúdo programático",
      alteracoes: [
        { tipo: "tarefa", nome: "Estudo de Caso — Módulo 3", acao: "atualizado", campos: ["descrição", "anexos"] },
        { tipo: "questionario", nome: "Avaliação Final", acao: "atualizado", campos: ["introdução"] },
        { tipo: "pagina", nome: "Apresentação da Disciplina", acao: "criado", campos: [] },
      ]
    },
    {
      versao: "05062601", data: "05/06/2026", autor: "coord.pedagogica",
      nota: "Revisão de atividades avaliativas",
      alteracoes: [
        { tipo: "tarefa", nome: "Trabalho Final", acao: "atualizado", campos: ["critérios de avaliação"] },
        { tipo: "questionario", nome: "Quiz Módulo 2", acao: "atualizado", campos: ["feedback"] },
      ]
    },
    {
      versao: "01052601", data: "01/05/2026", autor: "admin",
      nota: "Versão inicial do curso",
      alteracoes: []
    },
  ]
};

const cursosReplicados = [
  { id: 1, nome: "Turma 2026/1 — São Paulo", modeloId: 1, versaoAtual: "05062601", versaoModelo: "12062601", tamanho: "241 MB", alunos: 32, desatualizado: true },
  { id: 2, nome: "Turma 2026/1 — Rio de Janeiro", modeloId: 1, versaoAtual: "12062601", versaoModelo: "12062601", tamanho: "238 MB", alunos: 28, desatualizado: false },
  { id: 3, nome: "Turma 2026/1 — Minas Gerais", modeloId: 1, versaoAtual: "01052601", versaoModelo: "12062601", tamanho: "230 MB", alunos: 41, desatualizado: true },
];

const entregas = [
  {
    id: 1, modelo: "Téc. em Administração", destino: "Turma 2026/1 — SP",
    status: "concluido", inicio: "12/06 14:32", fim: "12/06 14:58",
    detalhes: {
      secoes: 8, atividades: 42, arquivos: 156, tamanho: "245 MB",
      itens: ["8 seções replicadas", "42 atividades copiadas", "156 arquivos transferidos", "Questionários: 12", "Tarefas: 18", "Páginas: 8"]
    }
  },
  {
    id: 2, modelo: "Téc. em Informática", destino: "Turma 2026/1 — RJ",
    status: "processando", inicio: "12/06 15:10", fim: null,
    detalhes: { progresso: 65, etapa: "Copiando arquivos de mídia (etapa 3 de 5)", itens: ["Seções: concluído", "Atividades: concluído", "Arquivos: em andamento..."] }
  },
  {
    id: 3, modelo: "Téc. em Contabilidade", destino: "Turma 2026/1 — MG",
    status: "erro", inicio: "12/06 12:45", fim: "12/06 12:51",
    detalhes: {
      erro: "Timeout na etapa de restore — memória PHP excedida (512MB)",
      causa: "O curso possui arquivos de vídeo grandes que excederam o memory_limit configurado no servidor.",
      solucao: ["Aumentar memory_limit para 1G no php.ini", "Ou fragmentar a replicação por seções (chunking)", "Contate o administrador do servidor para ajustar a configuração"],
      etapaFalha: "Etapa 4 de 5 — Restore de arquivos"
    }
  },
  {
    id: 4, modelo: "Téc. em Logística", destino: "Turma 2026/1 — BA",
    status: "pendente", inicio: "12/06 15:30", fim: null,
    detalhes: {
      motivo: "Aguardando conclusão de tarefa de maior prioridade na fila",
      posicao: 2,
      estimativa: "Previsão de início: 12/06 16:00",
      itens: ["Tarefa enfileirada com sucesso", "Hash de deduplicação gerado", "Posição na fila: 2 de 3"]
    }
  },
];

const filaItems = [
  { id: 1, tarefa: "Replicação completa", modelo: "Téc. em Informática", destino: "Turma 2026/1 — RJ", status: "processando", prioridade: "alta", progresso: 65, inicio: "12/06 15:10", worker: "worker-01", tentativas: 1 },
  { id: 2, tarefa: "Replicação completa", modelo: "Téc. em Logística", destino: "Turma 2026/1 — BA", status: "pendente", prioridade: "alta", progresso: 0, inicio: "12/06 15:30", worker: "—", tentativas: 0 },
  { id: 3, tarefa: "Snapshot", modelo: "Téc. em Administração", destino: "—", status: "concluido", prioridade: "baixa", progresso: 100, inicio: "12/06 14:28", worker: "worker-02", tentativas: 1 },
  { id: 4, tarefa: "Replicação completa", modelo: "Téc. em Contabilidade", destino: "Turma 2026/1 — MG", status: "erro", prioridade: "alta", progresso: 80, inicio: "12/06 12:45", worker: "worker-01", tentativas: 2 },
];

const auditoriaItems = [
  { evento: "delivery_completed", usuario: "admin", perfil: "Administrador", origem: "Téc. em Administração", destino: "Turma 2026/1 — RJ", timestamp: "12/06 14:58", duracao: "26min", tamanho: "245MB" },
  { evento: "snapshot_created", usuario: "coord.pedagogica", perfil: "Produção Pedagógica", origem: "Téc. em Administração", destino: "—", timestamp: "12/06 14:28", duracao: "2min", tamanho: "—" },
  { evento: "delivery_started", usuario: "admin", perfil: "Administrador", origem: "Téc. em Informática", destino: "Turma 2026/1 — RJ", timestamp: "12/06 15:10", duracao: "—", tamanho: "—" },
  { evento: "delivery_error", usuario: "sistema", perfil: "Sistema", origem: "Téc. em Contabilidade", destino: "Turma 2026/1 — MG", timestamp: "12/06 12:51", duracao: "6min", tamanho: "—" },
  { evento: "component_updated", usuario: "gestor.ops", perfil: "Gestor", origem: "Téc. em Logística", destino: "Turma 2026/1 — BA", timestamp: "11/06 17:00", duracao: "1min", tamanho: "—" },
  { evento: "context_locked", usuario: "admin", perfil: "Administrador", origem: "Téc. em Enfermagem", destino: "—", timestamp: "08/06 16:42", duracao: "<1s", tamanho: "—" },
];

const dadosAuditoriaPorDia = [
  { dia: "07/06", eventos: 4 }, { dia: "08/06", eventos: 9 },
  { dia: "09/06", eventos: 6 }, { dia: "10/06", eventos: 11 },
  { dia: "11/06", eventos: 7 }, { dia: "12/06", eventos: 8 },
];

const dadosReplicacoes = [
  { dia: "07/06", replicacoes: 2, erros: 0 },
  { dia: "08/06", replicacoes: 5, erros: 1 },
  { dia: "09/06", replicacoes: 3, erros: 0 },
  { dia: "10/06", replicacoes: 8, erros: 2 },
  { dia: "11/06", replicacoes: 4, erros: 0 },
  { dia: "12/06", replicacoes: 6, erros: 1 },
];

const dadosTarefasPorDia = [
  { dia: "07/06", tarefas: 3 }, { dia: "08/06", tarefas: 7 },
  { dia: "09/06", tarefas: 5 }, { dia: "10/06", tarefas: 9 },
  { dia: "11/06", tarefas: 4 }, { dia: "12/06", tarefas: 6 },
];

// ── COMPONENTES BASE ──────────────────────────────────────────────────────────
const Badge = ({ status, t }) => {
  const map = {
    bloqueado: { color: t.error, label: "Bloqueado" },
    ativo: { color: t.success, label: "Ativo" },
    pendente: { color: t.warning, label: "Pendente" },
    processando: { color: t.accent, label: "Processando" },
    concluido: { color: t.success, label: "Concluído" },
    erro: { color: t.error, label: "Erro" },
    alta: { color: t.error, label: "Alta" },
    baixa: { color: t.textMuted, label: "Baixa" },
    desatualizado: { color: t.warning, label: "Desatualizado" },
    atualizado: { color: t.success, label: "Atualizado" },
  };
  const s = map[status] || { color: t.textMuted, label: status };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 4, background: s.color + "18", color: s.color, border: `1px solid ${s.color}30` }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
      {s.label}
    </span>
  );
};

const Btn = ({ children, variant = "primary", onClick, small, t, disabled, full }) => {
  const styles = {
    primary: { background: t.accent, color: "#fff", border: "none" },
    secondary: { background: "transparent", color: t.textSecondary, border: `1px solid ${t.border}` },
    danger: { background: "transparent", color: t.error, border: `1px solid ${t.error}40` },
    ghost: { background: t.surfaceHover, color: t.textPrimary, border: `1px solid ${t.border}` },
    success: { background: t.success + "20", color: t.success, border: `1px solid ${t.success}40` },
    warning: { background: t.warning + "20", color: t.warning, border: `1px solid ${t.warning}40` },
  };
  return (
    <button onClick={disabled ? undefined : onClick} style={{
      ...styles[variant], padding: small ? "5px 10px" : "8px 16px",
      borderRadius: 6, cursor: disabled ? "not-allowed" : "pointer",
      fontSize: small ? 11 : 13, fontWeight: 600,
      display: "inline-flex", alignItems: "center", gap: 6,
      opacity: disabled ? 0.4 : 1, width: full ? "100%" : "auto",
      justifyContent: full ? "center" : "flex-start",
    }}>
      {children}
    </button>
  );
};

const Card = ({ children, t, style }) => (
  <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, ...style }}>
    {children}
  </div>
);

const StatCard = ({ label, value, sub, color, onClick, t }) => (
  <div onClick={onClick} style={{
    background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10,
    padding: "18px 22px", flex: 1, borderTop: `3px solid ${color}`,
    cursor: onClick ? "pointer" : "default", transition: "box-shadow 0.15s",
  }}
    onMouseEnter={e => onClick && (e.currentTarget.style.boxShadow = `0 0 0 2px ${color}30`)}
    onMouseLeave={e => (e.currentTarget.style.boxShadow = "none")}
  >
    <div style={{ color: t.textMuted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{label}</div>
    <div style={{ color: t.textPrimary, fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ color: t.textMuted, fontSize: 12, marginTop: 5 }}>{sub}</div>}
  </div>
);

const SectionTitle = ({ children, t }) => (
  <div style={{ color: t.textMuted, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 14 }}>{children}</div>
);

const TH = ({ children, t }) => (
  <th style={{ textAlign: "left", padding: "10px 14px", color: t.textMuted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", borderBottom: `1px solid ${t.border}`, whiteSpace: "nowrap" }}>{children}</th>
);

const TD = ({ children, style }) => (
  <td style={{ padding: "11px 14px", fontSize: 13, ...style }}>{children}</td>
);

// ── MODAIS ────────────────────────────────────────────────────────────────────
const Modal = ({ title, subtitle, children, onClose, t, wide }) => (
  <div style={{ position: "fixed", inset: 0, background: "#00000070", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300 }}>
    <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 28, width: wide ? 720 : 540, maxWidth: "94vw", maxHeight: "88vh", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <div style={{ color: t.textPrimary, fontSize: 16, fontWeight: 700 }}>{title}</div>
          {subtitle && <div style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>{subtitle}</div>}
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer", fontSize: 20, lineHeight: 1, padding: 4 }}>×</button>
      </div>
      {children}
    </div>
  </div>
);

const ModalDetalheEntrega = ({ entrega, onClose, t }) => {
  const d = entrega.detalhes;
  return (
    <Modal title={`Detalhes — ${entrega.status}`} subtitle={`${entrega.modelo} → ${entrega.destino}`} onClose={onClose} t={t} wide>
      {entrega.status === "concluido" && (
        <div>
          <div style={{ background: t.success + "10", border: `1px solid ${t.success}30`, borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <div style={{ color: t.success, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Entrega concluída com sucesso</div>
            <div style={{ color: t.textSecondary, fontSize: 12 }}>Início: {entrega.inicio} · Fim: {entrega.fim} · Duração: 26 minutos</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[["Seções", d.secoes], ["Atividades", d.atividades], ["Arquivos", d.arquivos], ["Tamanho", d.tamanho]].map(([k, v]) => (
              <div key={k} style={{ background: t.bg, borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ color: t.textPrimary, fontSize: 20, fontWeight: 700 }}>{v}</div>
                <div style={{ color: t.textMuted, fontSize: 11, marginTop: 3 }}>{k}</div>
              </div>
            ))}
          </div>
          <SectionTitle t={t}>O que foi entregue</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {d.itens.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: t.bg, borderRadius: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.success, flexShrink: 0 }} />
                <span style={{ color: t.textSecondary, fontSize: 13 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {entrega.status === "processando" && (
        <div>
          <div style={{ background: t.accent + "10", border: `1px solid ${t.accent}30`, borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <div style={{ color: t.accent, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Em processamento</div>
            <div style={{ color: t.textSecondary, fontSize: 12 }}>{d.etapa}</div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: t.textSecondary, fontSize: 12 }}>Progresso geral</span>
              <span style={{ color: t.accent, fontSize: 12, fontWeight: 600 }}>{d.progresso}%</span>
            </div>
            <div style={{ background: t.border, borderRadius: 6, height: 8 }}>
              <div style={{ background: t.accent, width: `${d.progresso}%`, height: "100%", borderRadius: 6, transition: "width 0.3s" }} />
            </div>
          </div>
          {d.itens.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: t.bg, borderRadius: 6, marginBottom: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: item.includes("andamento") ? t.accent : t.success, flexShrink: 0 }} />
              <span style={{ color: t.textSecondary, fontSize: 13 }}>{item}</span>
            </div>
          ))}
        </div>
      )}
      {entrega.status === "erro" && (
        <div>
          <div style={{ background: t.error + "10", border: `1px solid ${t.error}30`, borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <div style={{ color: t.error, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Erro na execução</div>
            <div style={{ color: t.textSecondary, fontSize: 13 }}>{d.erro}</div>
            <div style={{ color: t.textMuted, fontSize: 12, marginTop: 6 }}>Falhou em: {d.etapaFalha}</div>
          </div>
          <SectionTitle t={t}>Causa do problema</SectionTitle>
          <div style={{ background: t.bg, borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <p style={{ color: t.textSecondary, fontSize: 13, margin: 0 }}>{d.causa}</p>
          </div>
          <SectionTitle t={t}>Como solucionar</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
            {d.solucao.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 14px", background: t.bg, borderRadius: 7 }}>
                <span style={{ color: t.accent, fontWeight: 700, fontSize: 12, minWidth: 20 }}>{i + 1}.</span>
                <span style={{ color: t.textSecondary, fontSize: 13 }}>{s}</span>
              </div>
            ))}
          </div>
          <Btn variant="success" t={t}>Reprocessar tarefa</Btn>
        </div>
      )}
      {entrega.status === "pendente" && (
        <div>
          <div style={{ background: t.warning + "10", border: `1px solid ${t.warning}30`, borderRadius: 8, padding: 14, marginBottom: 20 }}>
            <div style={{ color: t.warning, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>Aguardando processamento</div>
            <div style={{ color: t.textSecondary, fontSize: 12 }}>{d.motivo}</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div style={{ background: t.bg, borderRadius: 8, padding: 14 }}>
              <div style={{ color: t.textMuted, fontSize: 11 }}>Posição na fila</div>
              <div style={{ color: t.textPrimary, fontSize: 22, fontWeight: 700 }}>{d.posicao}</div>
            </div>
            <div style={{ background: t.bg, borderRadius: 8, padding: 14 }}>
              <div style={{ color: t.textMuted, fontSize: 11 }}>Estimativa</div>
              <div style={{ color: t.textPrimary, fontSize: 13, fontWeight: 500, marginTop: 4 }}>{d.estimativa}</div>
            </div>
          </div>
          {d.itens.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: t.bg, borderRadius: 6, marginBottom: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.warning, flexShrink: 0 }} />
              <span style={{ color: t.textSecondary, fontSize: 13 }}>{item}</span>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <Btn variant="danger" t={t}>Cancelar tarefa</Btn>
          </div>
        </div>
      )}
    </Modal>
  );
};

const ModalReplicacao = ({ modelo, onClose, t }) => {
  const [selecionados, setSelecionados] = useState([]);
  const [confirmado, setConfirmado] = useState(false);
  const toggle = d => setSelecionados(p => p.includes(d) ? p.filter(x => x !== d) : [...p, d]);
  const destinosDisponiveis = ["Turma 2026/1 — São Paulo", "Turma 2026/1 — Rio de Janeiro", "Turma 2026/1 — Minas Gerais", "Turma 2026/1 — Bahia", "Turma 2026/2 — São Paulo"];
  return (
    <Modal title="Replicar curso modelo" subtitle={modelo} onClose={onClose} t={t}>
      {!confirmado ? (
        <>
          <SectionTitle t={t}>Selecione os destinos</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
            {destinosDisponiveis.map(d => (
              <label key={d} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: selecionados.includes(d) ? t.accent + "15" : t.bg, border: `1px solid ${selecionados.includes(d) ? t.accent : t.border}`, borderRadius: 7, cursor: "pointer" }}>
                <input type="checkbox" checked={selecionados.includes(d)} onChange={() => toggle(d)} style={{ accentColor: t.accent }} />
                <span style={{ color: t.textPrimary, fontSize: 13 }}>{d}</span>
              </label>
            ))}
          </div>
          <div style={{ background: t.warning + "15", border: `1px solid ${t.warning}30`, borderRadius: 7, padding: "10px 14px", marginBottom: 20 }}>
            <div style={{ color: t.warning, fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Atenção</div>
            <div style={{ color: t.textSecondary, fontSize: 12 }}>A replicação será processada em background. Dados acadêmicos existentes nos destinos serão preservados.</div>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <Btn variant="secondary" onClick={onClose} t={t}>Cancelar</Btn>
            <Btn onClick={() => selecionados.length > 0 && setConfirmado(true)} disabled={selecionados.length === 0} t={t}>
              Replicar para {selecionados.length} destino{selecionados.length !== 1 ? "s" : ""}
            </Btn>
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: t.success + "20", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>✓</div>
          <div style={{ color: t.textPrimary, fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Replicação enfileirada!</div>
          <div style={{ color: t.textSecondary, fontSize: 13, marginBottom: 24 }}>{selecionados.length} tarefa{selecionados.length !== 1 ? "s" : ""} adicionada{selecionados.length !== 1 ? "s" : ""} à fila.</div>
          <Btn onClick={onClose} t={t}>Fechar</Btn>
        </div>
      )}
    </Modal>
  );
};

const ModalCursoModelo = ({ modelo, onClose, t, onReplicar }) => {
  const [aba, setAba] = useState("visao");
  const [editando, setEditando] = useState(false);
  const vs = versoesPorModelo[modelo.id] || [];
  const cr = cursosReplicados.filter(c => c.modeloId === modelo.id);

  return (
    <Modal title={modelo.nome} subtitle={`Versão atual: ${modelo.versao}`} onClose={onClose} t={t} wide>
      <div style={{ display: "flex", gap: 6, marginBottom: 20, borderBottom: `1px solid ${t.border}`, paddingBottom: 0 }}>
        {[["visao", "Visão Geral"], ["versoes", "Versões"], ["replicados", "Cursos Replicados"]].map(([id, label]) => (
          <button key={id} onClick={() => setAba(id)} style={{
            padding: "8px 16px", background: "none", border: "none", cursor: "pointer",
            color: aba === id ? t.accent : t.textSecondary, fontWeight: aba === id ? 600 : 400,
            fontSize: 13, borderBottom: `2px solid ${aba === id ? t.accent : "transparent"}`,
            marginBottom: -1,
          }}>{label}</button>
        ))}
      </div>

      {aba === "visao" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[["Seções", modelo.secoes], ["Atividades", modelo.atividades], ["Destinos", modelo.destinos], ["Tamanho", modelo.tamanho]].map(([k, v]) => (
              <div key={k} style={{ background: t.bg, borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ color: t.textPrimary, fontSize: 20, fontWeight: 700 }}>{v}</div>
                <div style={{ color: t.textMuted, fontSize: 11, marginTop: 3 }}>{k}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div style={{ background: t.bg, borderRadius: 8, padding: 14 }}>
              <div style={{ color: t.textMuted, fontSize: 11, marginBottom: 8 }}>Último snapshot</div>
              <div style={{ color: t.textPrimary, fontSize: 13 }}>{modelo.snapshot}</div>
            </div>
            <div style={{ background: t.bg, borderRadius: 8, padding: 14 }}>
              <div style={{ color: t.textMuted, fontSize: 11, marginBottom: 8 }}>Status</div>
              <Badge status={modelo.status} t={t} />
            </div>
          </div>
          {modelo.desatualizados > 0 && (
            <div style={{ background: t.warning + "10", border: `1px solid ${t.warning}30`, borderRadius: 8, padding: 14, marginBottom: 20 }}>
              <div style={{ color: t.warning, fontWeight: 600, fontSize: 13, marginBottom: 4 }}>
                {modelo.desatualizados} curso{modelo.desatualizados > 1 ? "s" : ""} desatualizado{modelo.desatualizados > 1 ? "s" : ""}
              </div>
              <div style={{ color: t.textSecondary, fontSize: 12 }}>Esses cursos não receberam a última atualização do modelo.</div>
            </div>
          )}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn t={t} onClick={() => { onClose(); onReplicar(modelo.nome); }}>Replicar</Btn>
            <Btn variant="secondary" t={t}>Gerar snapshot</Btn>
            <a href="#" onClick={e => e.preventDefault()} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 6, background: t.info + "20", color: t.info, border: `1px solid ${t.info}40`, fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              Ver curso no Moodle
            </a>
            {modelo.status === "bloqueado" ? (
              <Btn variant="success" t={t}>Desbloquear</Btn>
            ) : (
              <Btn variant="ghost" t={t} onClick={() => setEditando(!editando)}>
                {editando ? "Cancelar edição" : "Editar conteúdo"}
              </Btn>
            )}
          </div>
          {modelo.status === "bloqueado" && (
            <div style={{ background: t.error + "10", border: `1px solid ${t.error}30`, borderRadius: 7, padding: "10px 14px", marginTop: 12 }}>
              <div style={{ color: t.error, fontSize: 12, fontWeight: 600, marginBottom: 3 }}>Curso bloqueado — edição impedida</div>
              <div style={{ color: t.textSecondary, fontSize: 12 }}>Este curso possui um snapshot ativo. Para editar, é necessário desbloquear o contexto primeiro. Isso criará uma nova versão após as alterações.</div>
            </div>
          )}
          {editando && modelo.status !== "bloqueado" && (
            <div style={{ background: t.success + "10", border: `1px solid ${t.success}30`, borderRadius: 7, padding: "10px 14px", marginTop: 12 }}>
              <div style={{ color: t.success, fontSize: 12, fontWeight: 600, marginBottom: 3 }}>Modo de edição ativo</div>
              <div style={{ color: t.textSecondary, fontSize: 12 }}>Você pode editar o conteúdo deste curso. Ao finalizar, gere um novo snapshot para registrar a versão.</div>
            </div>
          )}
        </div>
      )}

      {aba === "versoes" && (
        <div>
          {vs.map((v, i) => (
            <div key={i} style={{ background: i === 0 ? t.accent + "08" : t.bg, border: `1px solid ${i === 0 ? t.accent + "30" : t.border}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 14, color: t.accent, fontWeight: 700 }}>{v.versao}</span>
                  {i === 0 && <Badge status="ativo" t={t} />}
                </div>
                <span style={{ color: t.textMuted, fontSize: 12 }}>{v.autor} · {v.data}</span>
              </div>
              <div style={{ color: t.textSecondary, fontSize: 13, marginBottom: 12 }}>{v.nota}</div>
              {v.alteracoes.length > 0 ? (
                <>
                  <div style={{ color: t.textMuted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Alterações nesta versão</div>
                  {v.alteracoes.map((a, j) => (
                    <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: t.surface, borderRadius: 6, marginBottom: 6 }}>
                      <div>
                        <span style={{ color: t.textPrimary, fontSize: 12, fontWeight: 500 }}>{a.nome}</span>
                        <span style={{ color: t.textMuted, fontSize: 11, marginLeft: 8 }}>({a.tipo})</span>
                        {a.campos.length > 0 && <span style={{ color: t.textMuted, fontSize: 11, marginLeft: 4 }}>· {a.campos.join(", ")}</span>}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Badge status={a.acao === "atualizado" ? "ativo" : "processando"} t={t} />
                        {i === 0 && (
                          <Btn small variant="warning" t={t}>Atualizar salas dependentes</Btn>
                        )}
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div style={{ color: t.textMuted, fontSize: 12 }}>Versão inicial — sem diff disponível</div>
              )}
            </div>
          ))}
        </div>
      )}

      {aba === "replicados" && (
        <div>
          {cr.map((c, i) => (
            <div key={i} style={{ background: t.bg, border: `1px solid ${c.desatualizado ? t.warning + "50" : t.border}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <div style={{ color: t.textPrimary, fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{c.nome}</div>
                  <div style={{ color: t.textMuted, fontSize: 12 }}>{c.alunos} alunos · {c.tamanho}</div>
                </div>
                <Badge status={c.desatualizado ? "desatualizado" : "atualizado"} t={t} />
              </div>
              {c.desatualizado && (
                <div style={{ background: t.warning + "10", borderRadius: 7, padding: "10px 12px", marginBottom: 10 }}>
                  <div style={{ color: t.warning, fontSize: 12, fontWeight: 600, marginBottom: 3 }}>
                    Versão do curso: {c.versaoAtual} · Versão do modelo: {c.versaoModelo}
                  </div>
                  <div style={{ color: t.textSecondary, fontSize: 12 }}>Este curso não recebeu as últimas atualizações do modelo. Novidades: atualização de conteúdo programático e revisão de atividades.</div>
                </div>
              )}
              <div style={{ display: "flex", gap: 8 }}>
                <a href="#" onClick={e => e.preventDefault()} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 6, background: t.info + "20", color: t.info, border: `1px solid ${t.info}40`, fontSize: 12, fontWeight: 600, textDecoration: "none" }}>
                  Ver curso
                </a>
                {c.desatualizado && <Btn small variant="warning" t={t}>Atualizar para versão {c.versaoModelo}</Btn>}
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

// ── SEÇÕES ────────────────────────────────────────────────────────────────────
const Dashboard = ({ t, onErroClick, onFilaClick }) => {
  const recursosTotal = modelos.reduce((acc, m) => {
    Object.entries(m.recursos).forEach(([k, v]) => { acc[k] = (acc[k] || 0) + v; });
    return acc;
  }, {});
  const dadosRecursos = [
    { name: "Questionários", value: recursosTotal.questionario },
    { name: "Tarefas", value: recursosTotal.tarefa },
    { name: "Páginas", value: recursosTotal.pagina },
    { name: "Arquivos", value: recursosTotal.arquivo },
    { name: "Vídeos", value: recursosTotal.video },
    { name: "URLs", value: recursosTotal.url },
  ];
  const tamanhoTotal = modelos.reduce((acc, m) => acc + parseInt(m.tamanho), 0);
  const cursosEmUso = modelos.reduce((acc, m) => acc + m.destinos, 0);

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <StatCard label="Cursos modelo" value={modelos.length} sub="2 bloqueados" color={t.accent} t={t} />
        <StatCard label="Cursos em uso" value={cursosEmUso} sub="replicados ativos" color={t.info} t={t} />
        <StatCard label="Na fila" value="4" sub="1 processando · Clique" color={t.warning} onClick={onFilaClick} t={t} />
        <StatCard label="Erros ativos" value="1" sub="Clique para ver" color={t.error} onClick={onErroClick} t={t} />
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {[["Tamanho total dos modelos", `${tamanhoTotal} MB`, t.accent], ["Tamanho médio em uso", "238 MB", t.info], ["Desatualizados", "13 cursos", t.warning], ["Taxa de sucesso", "87%", t.success]].map(([label, value, color]) => (
          <div key={label} style={{ flex: 1, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 10, padding: "14px 18px" }}>
            <div style={{ color: t.textMuted, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
            <div style={{ color, fontSize: 22, fontWeight: 700 }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Tarefas processadas por dia</SectionTitle>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={dadosTarefasPorDia}>
              <XAxis dataKey="dia" tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textPrimary, fontSize: 12 }} />
              <Bar dataKey="tarefas" fill={t.accent} radius={[4, 4, 0, 0]} name="Tarefas" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Recursos nos cursos modelo</SectionTitle>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={dadosRecursos} cx="40%" cy="50%" outerRadius={65} dataKey="value" paddingAngle={2}>
                {dadosRecursos.map((_, i) => <Cell key={i} fill={t.chart[i % t.chart.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textPrimary, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: t.textSecondary }} layout="vertical" align="right" verticalAlign="middle" />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Replicações por dia</SectionTitle>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={dadosReplicacoes}>
              <XAxis dataKey="dia" tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textPrimary, fontSize: 12 }} />
              <Area type="monotone" dataKey="replicacoes" stroke={t.accent} fill={t.accent + "20"} strokeWidth={2} name="Replicações" />
              <Area type="monotone" dataKey="erros" stroke={t.error} fill={t.error + "20"} strokeWidth={2} name="Erros" />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: t.textSecondary }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Últimas operações</SectionTitle>
          {auditoriaItems.slice(0, 5).map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 0", borderBottom: i < 4 ? `1px solid ${t.border}` : "none" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: a.evento.includes("completed") ? t.success : a.evento.includes("error") ? t.error : t.accent, flexShrink: 0, marginTop: 4 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: "monospace", fontSize: 11, color: t.accent, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.evento}</div>
                <div style={{ color: t.textMuted, fontSize: 10, marginTop: 1 }}>{a.usuario} · {a.timestamp}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

const Modelos = ({ t, perfil, onReplicar }) => {
  const [busca, setBusca] = useState("");
  const [modalCurso, setModalCurso] = useState(null);
  const podeReplicar = perfis[perfil].permissoes.includes("delivery");
  const filtrados = modelos.filter(m => m.nome.toLowerCase().includes(busca.toLowerCase()));

  return (
    <div>
      {modalCurso && <ModalCursoModelo modelo={modalCurso} onClose={() => setModalCurso(null)} t={t} onReplicar={onReplicar} />}
      <Card t={t}>
        <div style={{ padding: "12px 18px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar curso modelo..." style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 6, padding: "7px 12px", color: t.textPrimary, fontSize: 13, outline: "none", width: 280 }} />
          {podeReplicar && <Btn small t={t}>+ Novo snapshot</Btn>}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>
            {["Curso modelo", "Versão", "Recursos", "Tamanho", "Destinos", "Desatualizados", "Status", "Ações"].map((h, i) => <TH key={i} t={t}>{h}</TH>)}
          </tr></thead>
          <tbody>
            {filtrados.map((m, i) => (
              <tr key={i} onMouseEnter={e => e.currentTarget.style.background = t.surfaceHover} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <TD style={{ color: t.textPrimary }}>
                  <button onClick={() => setModalCurso(m)} style={{ background: "none", border: "none", cursor: "pointer", color: t.accent, fontSize: 13, fontWeight: 600, padding: 0, textAlign: "left" }}>{m.nome}</button>
                </TD>
                <TD style={{ color: t.accent, fontFamily: "monospace", fontSize: 12 }}>{m.versao}</TD>
                <TD style={{ color: t.textSecondary }}>{m.atividades} atividades</TD>
                <TD style={{ color: t.textSecondary }}>{m.tamanho}</TD>
                <TD style={{ color: t.textSecondary }}>{m.destinos}</TD>
                <TD>
                  {m.desatualizados > 0
                    ? <Badge status="desatualizado" t={t} />
                    : <Badge status="atualizado" t={t} />}
                </TD>
                <TD><Badge status={m.status} t={t} /></TD>
                <TD>
                  <div style={{ display: "flex", gap: 6 }}>
                    {podeReplicar && <Btn small variant="ghost" onClick={() => onReplicar(m.nome)} t={t}>Replicar</Btn>}
                    <Btn small variant="secondary" onClick={() => setModalCurso(m)} t={t}>Ver</Btn>
                  </div>
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Delivery = ({ t }) => {
  const [modalEntrega, setModalEntrega] = useState(null);
  const statusColor = { concluido: t.success, processando: t.accent, erro: t.error, pendente: t.warning };
  return (
    <div>
      {modalEntrega && <ModalDetalheEntrega entrega={modalEntrega} onClose={() => setModalEntrega(null)} t={t} />}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {[["Concluídas", entregas.filter(e => e.status === "concluido").length, t.success],
          ["Em andamento", entregas.filter(e => e.status === "processando").length, t.accent],
          ["Com erro", entregas.filter(e => e.status === "erro").length, t.error],
          ["Pendentes", entregas.filter(e => e.status === "pendente").length, t.warning]
        ].map(([label, value, color]) => (
          <StatCard key={label} label={label} value={value} color={color} t={t} />
        ))}
      </div>
      <Card t={t}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>
            {["Modelo", "Destino", "Status", "Início", "Fim", "Detalhes"].map((h, i) => <TH key={i} t={t}>{h}</TH>)}
          </tr></thead>
          <tbody>
            {entregas.map((e, i) => (
              <tr key={i} onMouseEnter={el => el.currentTarget.style.background = t.surfaceHover} onMouseLeave={el => el.currentTarget.style.background = "transparent"}>
                <TD style={{ color: t.textPrimary, fontWeight: 500 }}>{e.modelo}</TD>
                <TD style={{ color: t.textSecondary }}>{e.destino}</TD>
                <TD>
                  <button onClick={() => setModalEntrega(e)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                    <Badge status={e.status} t={t} />
                  </button>
                </TD>
                <TD style={{ color: t.textMuted, fontSize: 12 }}>{e.inicio}</TD>
                <TD style={{ color: t.textMuted, fontSize: 12 }}>{e.fim || "—"}</TD>
                <TD>
                  <Btn small variant="ghost" onClick={() => setModalEntrega(e)} t={t}>Ver detalhes</Btn>
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Filas = ({ t, erroInicial }) => {
  const [modalErro, setModalErro] = useState(erroInicial ? entregas.find(e => e.status === "erro") : null);
  return (
    <div>
      {modalErro && <ModalDetalheEntrega entrega={modalErro} onClose={() => setModalErro(null)} t={t} />}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <StatCard label="Workers ativos" value="2" color={t.accent} t={t} />
        <StatCard label="Pendentes" value="1" color={t.warning} t={t} />
        <StatCard label="Dead-letter" value="0" color={t.error} t={t} />
        <StatCard label="Concluídas hoje" value="7" color={t.success} t={t} />
      </div>
      <Card t={t}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>
            {["Tarefa", "Modelo", "Destino", "Worker", "Prioridade", "Tentativas", "Progresso", "Status", "Ações"].map((h, i) => <TH key={i} t={t}>{h}</TH>)}
          </tr></thead>
          <tbody>
            {filaItems.map((f, i) => (
              <tr key={i} onMouseEnter={e => e.currentTarget.style.background = t.surfaceHover} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <TD style={{ color: t.textPrimary }}>{f.tarefa}</TD>
                <TD style={{ color: t.textPrimary, fontWeight: 500 }}>{f.modelo}</TD>
                <TD style={{ color: t.textSecondary }}>{f.destino}</TD>
                <TD style={{ color: t.textMuted, fontFamily: "monospace", fontSize: 11 }}>{f.worker}</TD>
                <TD><Badge status={f.prioridade} t={t} /></TD>
                <TD style={{ color: t.textSecondary }}>{f.tentativas}x</TD>
                <TD style={{ minWidth: 100 }}>
                  <div style={{ background: t.border, borderRadius: 4, height: 6 }}>
                    <div style={{ background: f.status === "erro" ? t.error : t.accent, width: `${f.progresso}%`, height: "100%", borderRadius: 4 }} />
                  </div>
                  <div style={{ color: t.textMuted, fontSize: 10, marginTop: 2 }}>{f.progresso}%</div>
                </TD>
                <TD><Badge status={f.status} t={t} /></TD>
                <TD>
                  <div style={{ display: "flex", gap: 6 }}>
                    {f.status === "erro" && <Btn small variant="danger" onClick={() => setModalErro(entregas.find(e => e.status === "erro"))} t={t}>Ver erro</Btn>}
                    {f.status === "pendente" && <Btn small variant="danger" t={t}>Cancelar</Btn>}
                  </div>
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Auditoria = ({ t }) => {
  const [busca, setBusca] = useState("");
  const [exportado, setExportado] = useState(false);
  const filtrados = auditoriaItems.filter(a =>
    a.evento.includes(busca) || a.usuario.includes(busca) || a.origem.toLowerCase().includes(busca.toLowerCase())
  );
  const dadosPorEvento = [
    { name: "delivery_completed", value: 2 },
    { name: "delivery_started", value: 2 },
    { name: "snapshot_created", value: 1 },
    { name: "delivery_error", value: 1 },
    { name: "component_updated", value: 1 },
    { name: "context_locked", value: 1 },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 20 }}>
        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Eventos por dia</SectionTitle>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={dadosAuditoriaPorDia}>
              <XAxis dataKey="dia" tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: t.textMuted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textPrimary, fontSize: 12 }} />
              <Bar dataKey="eventos" fill={t.accent} radius={[4, 4, 0, 0]} name="Eventos" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card t={t} style={{ padding: 20 }}>
          <SectionTitle t={t}>Distribuição por tipo de evento</SectionTitle>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={dadosPorEvento} cx="40%" cy="50%" outerRadius={60} dataKey="value" paddingAngle={2}>
                {dadosPorEvento.map((_, i) => <Cell key={i} fill={t.chart[i % t.chart.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textPrimary, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 10, color: t.textSecondary }} layout="vertical" align="right" verticalAlign="middle" />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card t={t}>
        <div style={{ padding: "12px 18px", borderBottom: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Filtrar por evento, usuário ou curso..." style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 6, padding: "7px 12px", color: t.textPrimary, fontSize: 13, outline: "none", flex: 1 }} />
          <Btn small variant="secondary" t={t} onClick={() => setExportado(true)}>Exportar CSV</Btn>
        </div>
        {exportado && (
          <div style={{ padding: "10px 18px", background: t.success + "10", borderBottom: `1px solid ${t.success}30` }}>
            <div style={{ color: t.success, fontSize: 12, fontWeight: 600 }}>Exportação gerada com sucesso</div>
            <div style={{ color: t.textMuted, fontSize: 11, marginTop: 2 }}>auditoria_coursedelivery_12062026.csv · {auditoriaItems.length} registros · campos: evento, perfil, usuário, origem, destino, duração, tamanho, timestamp</div>
          </div>
        )}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr>
            {["Evento", "Perfil", "Usuário", "Origem", "Destino", "Duração", "Tamanho", "Timestamp"].map((h, i) => <TH key={i} t={t}>{h}</TH>)}
          </tr></thead>
          <tbody>
            {filtrados.map((a, i) => (
              <tr key={i} onMouseEnter={e => e.currentTarget.style.background = t.surfaceHover} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <TD><span style={{ fontFamily: "monospace", fontSize: 11, color: t.accent }}>{a.evento}</span></TD>
                <TD style={{ color: t.textSecondary }}>{a.perfil}</TD>
                <TD style={{ color: t.textPrimary }}>{a.usuario}</TD>
                <TD style={{ color: t.textSecondary }}>{a.origem}</TD>
                <TD style={{ color: t.textSecondary }}>{a.destino}</TD>
                <TD style={{ color: t.textMuted, fontSize: 12 }}>{a.duracao}</TD>
                <TD style={{ color: t.textMuted, fontSize: 12 }}>{a.tamanho}</TD>
                <TD style={{ color: t.textMuted, fontSize: 12 }}>{a.timestamp}</TD>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Configuracoes = ({ t, perfilAtual, onPerfilChange }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
    <Card t={t} style={{ padding: 24 }}>
      <SectionTitle t={t}>Perfil de acesso simulado</SectionTitle>
      {Object.entries(perfis).map(([key, p]) => (
        <label key={key} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: perfilAtual === key ? t.accent + "10" : t.bg, border: `1px solid ${perfilAtual === key ? t.accent : t.border}`, borderRadius: 8, cursor: "pointer", marginBottom: 8 }}>
          <input type="radio" checked={perfilAtual === key} onChange={() => onPerfilChange(key)} style={{ accentColor: t.accent }} />
          <div>
            <div style={{ color: t.textPrimary, fontSize: 13, fontWeight: 500 }}>{p.label}</div>
            <div style={{ color: t.textMuted, fontSize: 11, marginTop: 2 }}>{p.permissoes.length} seções com acesso</div>
          </div>
        </label>
      ))}
    </Card>
    <Card t={t} style={{ padding: 24 }}>
      <SectionTitle t={t}>Permissões do perfil atual</SectionTitle>
      {navItems.map(item => {
        const tem = perfis[perfilAtual].permissoes.includes(item.id);
        return (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${t.border}` }}>
            <span style={{ color: tem ? t.textPrimary : t.textMuted, fontSize: 13 }}>{item.label}</span>
            <span style={{ color: tem ? t.success : t.error, fontSize: 13, fontWeight: 700 }}>{tem ? "Permitido" : "Bloqueado"}</span>
          </div>
        );
      })}
    </Card>
  </div>
);

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tema, setTema] = useState("claro");
  const [aba, setAba] = useState("dashboard");
  const [perfil, setPerfil] = useState("admin");
  const [modalReplicacao, setModalReplicacao] = useState(null);
  const [erroAbrir, setErroAbrir] = useState(false);
  const t = temas[tema];
  const perm = perfis[perfil].permissoes;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: t.bg, minHeight: "100vh", color: t.textPrimary }}>
      {modalReplicacao && <ModalReplicacao modelo={modalReplicacao} onClose={() => setModalReplicacao(null)} t={t} />}

      <div style={{ background: t.surface, borderBottom: `1px solid ${t.border}`, padding: "7px 24px", fontSize: 12, color: t.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
        <span>Administração do site</span>
        <span style={{ opacity: 0.4 }}>›</span>
        <span>Plugins locais</span>
        <span style={{ opacity: 0.4 }}>›</span>
        <span style={{ color: t.accent, fontWeight: 500 }}>Course Delivery</span>
      </div>

      <div style={{ display: "flex" }}>
        <div style={{ position: "fixed", top: 33, left: 0, bottom: 0, width: 210, background: t.sidebar, borderRight: `1px solid ${t.border}20`, display: "flex", flexDirection: "column", zIndex: 10 }}>
          <div style={{ padding: "18px 18px 14px", borderBottom: `1px solid #ffffff15` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: t.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✈</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Course Delivery</div>
                <div style={{ fontSize: 10, color: "#ffffff50", marginTop: 1 }}>Delivery Acadêmico</div>
              </div>
            </div>
          </div>
          <nav style={{ padding: "10px 8px", flex: 1 }}>
            {navItems.filter(n => perm.includes(n.id)).map(item => (
              <button key={item.id} onClick={() => { setAba(item.id); setErroAbrir(false); }} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%",
                padding: "9px 12px", borderRadius: 7, border: "none", cursor: "pointer",
                background: aba === item.id ? t.accent + "30" : "transparent",
                color: aba === item.id ? "#fff" : t.sidebarText,
                fontSize: 13, fontWeight: aba === item.id ? 600 : 400, marginBottom: 2,
              }}>
                <span>{item.label}</span>
                {item.id === "filas" && filaItems.some(f => f.status === "erro") && (
                  <span style={{ background: t.error, color: "#fff", borderRadius: 10, fontSize: 10, fontWeight: 700, padding: "1px 6px" }}>1</span>
                )}
              </button>
            ))}
          </nav>
          <div style={{ padding: "12px 14px", borderTop: `1px solid #ffffff15` }}>
            <div style={{ color: "#ffffff70", fontSize: 11, marginBottom: 6 }}>{perfis[perfil].label}</div>
            <button onClick={() => setTema(tema === "claro" ? "escuro" : "claro")} style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #ffffff20", background: "transparent", color: "#ffffff70", cursor: "pointer", fontSize: 12 }}>
              {tema === "claro" ? "Modo escuro" : "Modo claro"}
            </button>
          </div>
        </div>

        <div style={{ marginLeft: 210, padding: "26px 30px", flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
            <div>
              <div style={{ color: t.textMuted, fontSize: 12, marginBottom: 4 }}>Administração do site › Plugins locais › Course Delivery</div>
              <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: t.textPrimary }}>{navItems.find(n => n.id === aba)?.label}</h1>
            </div>
            {perm.includes("delivery") && (
              <Btn t={t} onClick={() => setModalReplicacao("Selecionar modelo")}>+ Nova replicação</Btn>
            )}
          </div>

          {aba === "dashboard" && <Dashboard t={t} onErroClick={() => { setAba("filas"); setErroAbrir(true); }} onFilaClick={() => setAba("filas")} />}
          {aba === "modelos" && <Modelos t={t} perfil={perfil} onReplicar={setModalReplicacao} />}
          {aba === "delivery" && <Delivery t={t} />}
          {aba === "filas" && <Filas t={t} erroInicial={erroAbrir} />}
          {aba === "auditoria" && <Auditoria t={t} />}
          {aba === "configuracoes" && <Configuracoes t={t} perfilAtual={perfil} onPerfilChange={p => { setPerfil(p); setAba("dashboard"); }} />}
        </div>
      </div>
    </div>
  );
}
