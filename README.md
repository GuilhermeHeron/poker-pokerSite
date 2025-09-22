# 🃏 Poker Strategy Site

Um site interativo para análise de estratégias de poker Texas Hold'em, desenvolvido com React, TypeScript e Tailwind CSS.

## 📋 Sobre o Projeto

Este projeto é uma ferramenta educacional para jogadores de poker que desejam estudar e praticar estratégias de diferentes posições na mesa. O site oferece uma interface visual intuitiva para explorar ranges de mãos e suas respectivas ações recomendadas.

## ✨ Funcionalidades

### 🎯 **Análise de Posições**
- **6 posições diferentes**: UTG, HJ, CO, BTN, SB, BB
- **Ações específicas por posição**: RFI, 3-bet, call, fold
- **Tamanhos de aposta otimizados** para cada posição

### 🃏 **Grid de Mãos Interativo**
- **Visualização completa** de todas as 169 combinações de mãos
- **Cores intuitivas** para diferentes ações:
  - 🔴 **Vermelho**: All-in e Raise
  - 🟢 **Verde**: Call
  - 🔵 **Azul**: Fold
- **Seleção dinâmica** de mãos para análise detalhada

### 🎮 **Mesa Virtual**
- **Interface de mesa** com posições dos jogadores
- **Seletor de cartas** para simular mãos específicas
- **Conversão automática** para notação padrão de poker

### 📊 **Estatísticas Detalhadas**
- **Percentuais precisos** para cada ação
- **Análise em tempo real** das mãos selecionadas
- **Dados baseados em solvers** de poker

## 🚀 Tecnologias Utilizadas

- **React 18** - Framework principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **ESLint** - Linting de código

## 📦 Instalação

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/poker-strategy-site.git
cd poker-strategy-site
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia o servidor de desenvolvimento

# Build
npm run build        # Cria build de produção
npm run preview      # Preview do build de produção

# Linting
npm run lint         # Executa o ESLint
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ActionButtons.tsx    # Botões de ação
│   ├── ActionSection.tsx    # Seção de ações
│   ├── Footer.tsx           # Rodapé
│   ├── HandGrid.tsx         # Grid de mãos
│   ├── HandStats.tsx        # Estatísticas das mãos
│   ├── Header.tsx           # Cabeçalho
│   ├── StrategySelector.tsx # Seletor de estratégias
│   └── VirtualTable.tsx     # Mesa virtual
├── data/
│   └── strategies.ts        # Dados das estratégias
├── types/
│   └── index.ts            # Definições de tipos
├── utils/
│   └── cardUtils.ts        # Utilitários para cartas
├── App.tsx                 # Componente principal
├── main.tsx               # Ponto de entrada
└── index.css              # Estilos globais
```

## 🎮 Como Usar

1. **Selecione uma posição** na mesa virtual
2. **Escolha uma ação** nos botões disponíveis
3. **Visualize o grid** de mãos com as cores correspondentes
4. **Clique em uma mão** para ver estatísticas detalhadas
5. **Use o seletor de cartas** para simular mãos específicas

## 🎯 Estratégias Implementadas

O site inclui estratégias baseadas em:
- **GTO (Game Theory Optimal)** para cash games
- **Tamanhos de aposta** otimizados por posição
- **Ranges de 3-bet** balanceados
- **Defesas contra raises** por posição

## 🔧 Configuração de Desenvolvimento

### Estrutura de Dados
As estratégias são definidas no arquivo `src/data/strategies.ts` com a seguinte estrutura:

```typescript
interface HandStrategy {
  hand: string;           // Notação da mão (ex: "AKs", "QQ")
  percentages: {
    raise: number;        // % para raise
    call: number;         // % para call
    fold: number;         // % para fold
    allin: number;        // % para all-in
  };
}
```

### Adicionando Novas Estratégias
1. Edite o arquivo `src/data/strategies.ts`
2. Adicione as novas posições e ações
3. Defina os percentuais para cada mão
4. O site atualizará automaticamente

## 🌐 Deploy

### Vercel (Recomendado)
```bash
npm run build
# Faça upload da pasta 'dist' para a Vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta 'dist' para a Netlify
```

### GitHub Pages
```bash
npm run build
# Configure o GitHub Actions para deploy automático
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

- **GitHub**: [@seu-usuario](https://github.com/seu-usuario)
- **Email**: seu-email@exemplo.com

## 🙏 Agradecimentos

- Comunidade de poker por compartilhar conhecimento
- Desenvolvedores dos solvers de poker
- Contribuidores do React e TypeScript

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!** ⭐
