# ⚡ Testes automatizados com Bun

Este repositório é uma **demonstração simples do Bun executando testes automatizados** usando seu test runner nativo.

O objetivo é mostrar, na prática, como o Bun lida com testes de forma rápida, direta e sem dependências externas.

---

## 🧪 O que este projeto demonstra

- Execução de testes com **bun:test**
- Uso de **TypeScript**
- Manipulação de arquivos JSON durante os testes
- Setup e limpeza de dados entre execuções

Tudo foi feito de forma intencionalmente simples, apenas para evidenciar o funcionamento do Bun.

---

## 🚀 Tecnologias utilizadas

- **Bun** (runtime e test runner)
- **TypeScript**

---

## 📂 Estrutura do projeto

```text
├── users.ts           # Funções de acesso aos dados
├── db.json            # Banco de dados em arquivo
├── test/
│   ├── users.test.ts  # Testes automatizados
│   ├── fixtures.ts    # Dados mockados
│   └── utils.ts       # Helpers de setup/teardown
├── README.md
```

---

## ▶️ Executando os testes

Instale o Bun:

```bash
curl -fsSL https://bun.sh/install | bash
```

Execute os testes:

```bash
bun test
```

Exemplo de saída:

```text
✓ users > getAll > Deve retornar um array vazio [1.00ms]
✓ users > getAll > Deve retornar todos os dados [2.00ms]

Ran 2 tests in 3ms
```

---

## 🎯 Objetivo

Este projeto foi criado apenas como:

- Exemplo prático de testes com Bun
- Material de estudo
- Apoio para compartilhamento técnico (ex: LinkedIn)

Não há foco em comparação ou benchmark formal.

---

## 👨‍💻 Autor

**João Felipe Rodrigues da Silva**

⭐ Se este exemplo te ajudou a entender melhor o Bun, fique à vontade para deixar uma estrela no repositório.
