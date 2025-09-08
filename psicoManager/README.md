# 🚀 PsicoManager Frontend Challenge

> **Aplicação React moderna com arquitetura escalável, fluxo multi-step intuitivo e experiência do usuário excepcional.**

[![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Styled Components](https://img.shields.io/badge/Styled%20Components-6.1.19-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)](https://styled-components.com/)

## 🎯 Visão Geral

Sistema completo de configuração do **PsicoBank** com fluxo multi-step, validação robusta e persistência de dados. Desenvolvido com as melhores práticas de arquitetura, acessibilidade e experiência do usuário.

## 🛠️ Stack Tecnológica

### **Core**
- **React 19.1.1** + **TypeScript 5.8.3** + **Vite 7.1.2**
- **Styled Components 6.1.19** para estilização
- **Zustand 4.5.6** para gerenciamento de estado
- **React Router DOM 7.8.2** para roteamento

### **Forms & Validation**
- **React Hook Form 7.62.0** + **Zod 4.1.5** para validação type-safe
- **React Quill New 3.6.0** para editor de texto rico

### **Testing & Quality**
- **Vitest 3.2.4** + **Testing Library 16.3.0**
- **ESLint 9.35.0** + **Prettier 3.5.3**

## ✨ Funcionalidades Principais

### 🏦 **PsicoBank Configuration Flow**

#### **Step 1: Account Setup**
- Validação de dados bancários (CPF/CNPJ)
- Formulário dinâmico (Pessoa Física/Jurídica)
- Máscaras de input automáticas

#### **Step 2: Messaging Configuration**
- Editor de texto rico com React Quill
- Marcação dinâmica para personalização
- Validação de conteúdo HTML

#### **Step 3: Payment Methods**
- Seleção múltipla de métodos de pagamento
- Configurações avançadas (multa, juros)
- Interface responsiva

### 🎯 **Funcionalidades Avançadas**

- **Navegação Inteligente**: Botão "Voltar" nos steps 2-3, "Finalizar" no último
- **Persistência de Dados**: Salvamento automático entre navegação
- **Validação Robusta**: Schemas Zod com feedback em tempo real
- **Acessibilidade Completa**: ARIA labels, navegação por teclado

## 🏗️ Arquitetura

### **Feature-Based Architecture**
```
src/
├── features/PsicoBank/     # Feature principal
│   ├── components/         # Steps do modal
│   ├── hooks/             # Lógica de negócio
│   └── types/             # Tipagens específicas
├── components/            # Componentes reutilizáveis
├── hooks/                 # Hooks customizados globais
├── stores/                # Zustand stores (Router, UI)
└── utils/                 # Validadores e formatadores
```

### **Padrões Implementados**
- **Component-Driven Development** com composição
- **Custom Hooks** para lógica reutilizável
- **Type-Safe** com TypeScript strict
- **State Management** modular com Zustand

## 🧪 Qualidade & Testes

- **✅ 100% dos Hooks** testados
- **✅ 100% dos Componentes** testados
- **✅ 100% dos Utilitários** testados
- **✅ Cobertura Abrangente** com Vitest + Testing Library

## 🚀 Como Executar

```bash
# Instalação
yarn install

# Desenvolvimento
yarn dev

# Build
yarn build

# Testes
yarn test
```

**Acesse:** http://localhost:5173

## 📦 Scripts

```bash
yarn dev              # Desenvolvimento
yarn build            # Build de produção
yarn test             # Executa testes
yarn lint             # Linting
yarn format           # Formatação
```

## 🎨 Design System

### **Componentes Implementados**
- `TextInput`, `CheckBox`, `DropdownSelect` - Formulários
- `Modal`, `Stepper`, `Alert` - Layout
- `Button`, `Avatar`, `Notifications` - UI

### **Tema Consistente**
- Sistema de cores centralizado
- Responsividade mobile-first
- Acessibilidade WCAG compliant

## 🏆 Destaques Técnicos

- **Fluxo Multi-Step** com persistência de dados
- **Validação em Tempo Real** com Zod + RHF
- **Editor de Texto Rico** com React Quill
- **Navegação Intuitiva** entre steps
- **Testes Abrangentes** com alta cobertura
- **Código Limpo** e bem documentado

---

**Desenvolvido com ❤️ e as melhores práticas da indústria.**