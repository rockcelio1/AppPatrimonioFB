# **App Name**: Nexus Patrimônio

## Core Features:

- Autenticação Segura e Controle de Acesso: Gerenciamento completo de login, logout e controle de acesso baseado em papéis (RBAC) para proteger rotas e funcionalidades, garantindo que usuários autorizados acessem somente recursos pertinentes.
- Gestão Abrangente de Ativos: CRUD completo para equipamentos e periféricos, incluindo detalhamento patrimonial, técnico e financeiro, vínculos entre itens, rastreamento de status e histórico de movimentações.
- Ciclo de Vida de Empréstimos e Manutenções: Funcionalidades para gerenciar o ciclo de vida de empréstimos (criação, devolução, emissão de termos, assinatura eletrônica) e manutenções (abertura, atualização, acompanhamento de custos e status), integrando-se com o inventário de ativos.
- Assistente Inteligente de Importação de Dados: Um módulo robusto de importação em lote para dados de equipamentos, periféricos e usuários em múltiplos formatos (XLSX, CSV, XML, PDF assistido), com pré-visualização, validação, dry-run e uma ferramenta de mapeamento automático de campos alimentada por IA para identificar colunas de dados com base em padrões de nome (ex: 'patrimony', 'tombo').
- Trilha de Auditoria Imutável: Registro imutável e detalhado de todas as ações críticas do sistema, alterações de dados e movimentações de ativos, incluindo quem fez o quê, quando e as mudanças antes/depois, com capacidade de consulta e filtro.
- Dashboard Dinâmico e Relatórios Personalizáveis: Painel de controle com visão geral do inventário, indicadores-chave, busca rápida e gráficos interativos. Geração de relatórios filtrados de equipamentos, empréstimos, manutenções e garantias, com opções de exportação.
- Administração de Usuários e Desligamento: Gestão completa de usuários (criação, edição, atribuição de perfis, ativação/inativação) e fluxo de desligamento com identificação de pendências de ativos, devolução assistida e registro histórico.

## Style Guidelines:

- Esquema de cores claro, focado em profissionalismo e clareza. Cor primária: um azul corporativo (#2259CD), remetendo a confiabilidade e eficiência.
- Cor de fundo: um cinza muito claro com leve tonalidade azul (#F0F2F5), proporcionando uma base limpa e confortável para leitura.
- Cor de destaque: um azul-petróleo moderno (#55CCE4), utilizada para elementos interativos e de atenção, contrastando de forma profissional.
- Fonte para títulos e corpo do texto: 'Inter' (sans-serif), escolhida por sua legibilidade, modernidade e neutralidade, ideal para aplicações corporativas com grande volume de dados.
- Utilizar um conjunto de ícones modernos, lineares e funcionais que representem claramente as ações e módulos do sistema, garantindo facilidade de reconhecimento.
- Layout com navegação lateral (sidebar) persistente e cabeçalho fixo (header) para todas as páginas autenticadas. Estrutura de conteúdo principal limpa, corporativa e responsiva, com foco na organização de tabelas, formulários e cards de dashboard.
- Animações sutis e funcionais, aplicadas para fornecer feedback visual sobre interações (ex: carregamento, sucesso de operações) sem distrair o usuário, mantendo uma experiência ágil.