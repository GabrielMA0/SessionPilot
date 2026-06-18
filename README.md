# 🚀 SessionPilot

SessionPilot é uma aplicação desktop desenvolvida com Electron, React e TypeScript que permite abrir múltiplas abas simultaneamente em uma única sessão privada (anônima) dos navegadores Chrome, Edge ou Firefox.

O objetivo do projeto é facilitar testes, validações de sessões independentes e automação de abertura de múltiplas páginas de forma rápida e intuitiva.

---

## ✨ Funcionalidades

- Abertura de múltiplas abas simultaneamente
- Suporte a sessões privadas/anônimas
- Compatível com:
    - Google Chrome
    - Microsoft Edge
    - Mozilla Firefox
- Detecção de navegador não instalado
- Interface moderna construída com React
- Aplicação desktop multiplataforma (Windows, macOS e Linux)

---

## 🛠️ Tecnologias Utilizadas

### Front-end

- React 18
- TypeScript
- React Router
- React Hook Form
- Zod
- Tailwind CSS

### Desktop

- Electron
- Electron Builder

### Ferramentas

- Vite
- ESLint

---

## 🚀 Executando o Projeto

### Instalar dependências

```bash
npm install
```

### Executar em modo desenvolvimento

```bash
npm run dev
```

---

## 📦 Gerar Build

### macOS

```bash
npm run build
```

O instalador será gerado em:

```text
release/
```

### Windows

```bash
npm run build
```

Será gerado um instalador `.exe` utilizando NSIS.

### Linux

```bash
npm run build
```

Será gerado um arquivo `.AppImage`.

---

## 🖥️ Como Utilizar

1. Escolha o navegador desejado.
2. Informe a URL de destino.
3. Defina a quantidade de abas.
4. Clique em **Iniciar Sessão Anônima**.
5. O navegador será aberto em modo privado com todas as abas configuradas.

---

## 🔒 Segurança

A aplicação utiliza o processo principal do Electron para interagir com o sistema operacional através de IPC (Inter-Process Communication), mantendo a interface React isolada da camada nativa.

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em estudos de Electron, integração entre React e aplicações desktop, comunicação IPC e distribuição multiplataforma.

---

## 👨‍💻 Autor

Gabriel Moreira Araújo

- GitHub: https://github.com/GabrielMA0
- LinkedIn: https://www.linkedin.com/in/gabriel-m-araujo/

```

```
