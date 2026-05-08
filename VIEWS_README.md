# Sistema de Gerenciamento - Views

## Estrutura de Diretórios

```
views/
├── index.html          # Página inicial com dashboard
├── lixeira.html        # Gerenciamento de Lixeira
├── nomes.html          # Gerenciamento de Nomes
└── report.html         # Gerenciamento de Relatórios

public/
├── style.css           # Estilos globais
├── api.js              # Cliente HTTP genérico
├── lixeira.js          # Lógica para Lixeira
├── nomes.js            # Lógica para Nomes
└── report.js           # Lógica para Relatórios
```

## Como Usar

1. **Acesse a aplicação**
   - Abra seu navegador em `http://localhost:5000`

2. **Dashboard Principal**
   - Página inicial com links para cada módulo
   - Cards intuitivos para navegação
   - **Novo**: Exibe resultados de pesquisas anteriores

3. **Gerenciar Lixeira**
   - Adicionar novos items
   - Editar items existentes
   - Deletar items
   - Visualizar data de criação
   - **Novo**: Pesquisar items por descrição ou ID

4. **Gerenciar Nomes**
   - Adicionar novos nomes
   - Editar nomes
   - Deletar nomes
   - Lista completa com datas
   - **Novo**: Pesquisar nomes por nome ou ID

5. **Gerenciar Relatórios**
   - Criar relatórios descritivos
   - Editar relatórios existentes
   - Deletar relatórios
   - Visualizar histórico
   - **Novo**: Pesquisar relatórios por descrição ou ID

## Funcionalidades

### Operações CRUD Completas
- ✅ Create (Criar)
- ✅ Read (Ler/Listar)
- ✅ Update (Atualizar)
- ✅ Delete (Deletar)

### Funcionalidade de Busca e Redirecionamento
- ✅ Campo de busca em cada página (Lixeira, Nomes, Relatórios)
- ✅ Filtro por descrição/nome ou ID
- ✅ Redirecionamento automático para a página principal
- ✅ Exibição de resultados na página inicial
- ✅ Botão para limpar resultados

### Interface
- ✅ Design responsivo (mobile-friendly)
- ✅ Modals para edição
- ✅ Mensagens de sucesso/erro
- ✅ Tabelas com dados formatados
- ✅ Navegação intuitiva
- ✅ Campo de busca com suporte a Enter

### Estilos
- ✅ Paleta de cores moderna
- ✅ Sombras e animações suaves
- ✅ Botões com hover effects
- ✅ Design consistente
- ✅ Seção de resultados com destaque visual

## Como Usar a Busca

1. **Acessar a página de gerenciamento** (Lixeira, Nomes ou Relatórios)
2. **Digitar no campo de busca** o termo que deseja encontrar
3. **Clicar em "Buscar"** ou pressionar **Enter**
4. **Aguardar o redirecionamento** para a página principal
5. **Ver os resultados** na seção de resultados da busca
6. **Clicar em "Limpar Resultados"** para remover a exibição

## Variáveis Ambiente

Certifique-se que seu `.env` tem:
```
PORT=5000
mongoUri=seu_mongo_uri_aqui
```

## API Endpoints

### Lixeira
- `GET /lixeira` - Listar todos
- `POST /lixeira` - Criar novo
- `PUT /lixeira/:id` - Atualizar
- `DELETE /lixeira/:id` - Deletar

### Nomes
- `GET /nomes` - Listar todos
- `POST /nomes` - Criar novo
- `PUT /nomes/:id` - Atualizar
- `DELETE /nomes/:id` - Deletar

### Relatórios
- `GET /report` - Listar todos
- `POST /report` - Criar novo
- `PUT /report/:id` - Atualizar
- `DELETE /report/:id` - Deletar

## Notas

- A aplicação usa Fetch API para requisições HTTP
- CORS está configurado para aceitar requisições do frontend
- As views são servidas como arquivos estáticos
- Os resultados de busca são armazenados em `sessionStorage` (limpos ao fechar a abinha)
- A busca é case-insensitive (não diferencia maiúsculas de minúsculas)
- Os scripts usam async/await para operações assíncronas
