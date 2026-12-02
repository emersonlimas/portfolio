# Kit de agentes Codex - Portfólio

**O que contém:** instruções centrais (`AGENTS.md`), 12 agentes customizados reais (`.codex/agents/*.toml`), configuração de subagentes (`.codex/config.toml`), brief, fonte editorial, design tokens, arquitetura, roadmap, gates, status e prompts faseados.

**Instalação:** extraia o conteúdo desta pasta diretamente na raiz do repositório do portfólio, preservando a pasta oculta `.codex`. No Windows, confirme que `.codex/agents` foi copiada. Abra/reabra o Codex no diretório. Cole no Codex o texto de `prompts/01_INICIAR_F0.md`.

**Importante:** arquivos TOML definem subagentes reconhecidos pelas versões atuais do Codex; podem rodar com delegação explícita. `AGENTS.md` contém instruções permanentes e não é um agente separado. A presença de arquivos não inicia subagentes automaticamente em toda versão/configuração. Sem multiagentes, o Codex deve executar o fluxo por papéis sequenciais.

**Escopo:** este pacote prepara projeto e equipe; ainda não implementa o site. O conteúdo profissional é provisório e depende de validação humana. A URL de referência inspira somente as categorias de informação, nunca layout/código/copy.

**Documentação de referência:** https://learn.chatgpt.com/docs/agent-configuration/subagents e https://gsap.com/react.
