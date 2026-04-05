# 🛍️ Loja Online - HTML, CSS e JavaScript Puro

Uma loja online elegante e funcional construída com **HTML, CSS e JavaScript puro**, sem dependências de frameworks. Design dark mode com verde neon, totalmente responsiva e pronta para produção.

## ✨ Características

- **Design Elegante**: Dark mode com verde neon (#00e5a0), tipografia moderna (Syne + DM Sans)
- **Funcionalidades Completas**:
  - Catálogo de 56 produtos em 10 categorias
  - Sistema de carrinho de compras com persistência em localStorage
  - Busca em tempo real de produtos
  - Filtros por categoria
  - Finalização de pedidos via WhatsApp
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Performance**: Sem dependências externas, carrega rapidamente
- **Sem Frameworks**: Apenas HTML, CSS e JavaScript vanilla

## 📁 Estrutura de Arquivos

```
loja-html/
├── index.html      # Estrutura HTML da loja
├── styles.css      # Estilos CSS (dark mode + verde neon)
├── script.js       # Lógica JavaScript (carrinho, filtros, etc)
├── data.json       # Dados de categorias e produtos
└── README.md       # Este arquivo
```

## 🚀 Como Usar

### Opção 1: Servidor Local (Python)

```bash
cd loja-html
python3 -m http.server 8000
```

Acesse: `http://localhost:8000`

### Opção 2: Servidor Local (Node.js)

```bash
cd loja-html
npx http-server
```

### Opção 3: Abrir Diretamente

Basta abrir `index.html` em um navegador moderno (Chrome, Firefox, Safari, Edge).

## 🎯 Funcionalidades

### 1. Catálogo de Produtos
- 56 produtos em 10 categorias diferentes
- Cada produto exibe nome, descrição e preço
- Preços formatados em Real (R$)

### 2. Carrinho de Compras
- Adicionar produtos ao carrinho
- Aumentar/diminuir quantidade
- Remover itens do carrinho
- Cálculo automático do total
- Persistência em localStorage (carrinho salvo mesmo após fechar o navegador)

### 3. Busca e Filtros
- Busca em tempo real por nome do produto
- Filtros por categoria (10 categorias disponíveis)
- Exibição de quantidade de produtos por categoria

### 4. Finalização via WhatsApp
- Gera mensagem formatada com lista de itens
- Inclui quantidades e preços individuais
- Calcula total automaticamente
- Abre WhatsApp com mensagem pré-preenchida
- Número padrão: +5581999491400 (editável em `script.js`)

### 5. Interface Responsiva
- Header sticky com carrinho
- Tabs de categorias com scroll horizontal
- Grid de produtos adaptável
- Drawer do carrinho deslizante
- Totalmente otimizado para mobile

## 🎨 Personalização

### Alterar Número de WhatsApp

Edite `script.js` e procure por:

```javascript
const WHATSAPP_NUMBER = '5581999491400';
```

Substitua pelo seu número (formato: 55 + DDD + número, sem caracteres especiais).

### Adicionar/Editar Produtos

Edite `data.json` e adicione novos produtos ou categorias:

```json
{
  "id": 57,
  "name": "Novo Produto",
  "description": "Descrição do produto",
  "price": "999.90",
  "categoryId": 1,
  "stock": 10
}
```

### Alterar Cores

Edite `styles.css` e modifique as variáveis CSS:

```css
:root {
  --bg: #0a0a0f;           /* Fundo escuro */
  --card: #16161f;         /* Cards */
  --accent: #00e5a0;       /* Verde neon */
  --text: #f0f0f5;         /* Texto principal */
  --wpp: #25d366;          /* Verde WhatsApp */
}
```

### Alterar Tipografia

As fontes usadas são do Google Fonts (Syne e DM Sans). Para mudar, edite o link em `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=SuaFonte:wght@400;600;700&display=swap" rel="stylesheet">
```

## 💾 Armazenamento

### localStorage
- Carrinho é salvo automaticamente em `localStorage` com a chave `loja_cart`
- Persiste mesmo após fechar o navegador
- Pode ser limpo manualmente via DevTools ou botão "Limpar carrinho"

### data.json
- Contém todos os produtos e categorias
- Carregado via fetch na inicialização
- Pode ser substituído por uma API REST

## 📱 Responsividade

- **Desktop**: Grid de 4 colunas
- **Tablet**: Grid de 3 colunas
- **Mobile**: Grid de 2 colunas (até 400px: 1 coluna)
- **Header**: Sticky com logo e carrinho
- **Carrinho**: Drawer deslizante (100% em mobile, 448px em desktop)

## 🔧 Requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Sem dependências externas
- Sem servidor necessário (funciona localmente)

## 📊 Estrutura de Dados

### Categorias (10)
1. Relógios Xiaomi
2. Caixas de Som
3. Receptores
4. Apple
5. Xiaomi Redmi
6. Note 14
7. Note 15
8. POCO C
9. POCO M/X
10. Realme

### Produtos (56)
- Cada produto tem: id, nome, descrição, preço, categoryId, estoque

## 🎯 Próximos Passos

1. **Integrar com Backend**: Conecte com uma API REST para gerenciar produtos dinamicamente
2. **Adicionar Imagens**: Inclua URLs de imagens dos produtos em `data.json`
3. **Sistema de Avaliações**: Implemente reviews e ratings de clientes
4. **Página de Detalhes**: Crie página individual de cada produto
5. **Integração de Pagamento**: Adicione Stripe ou PagSeguro para pagamentos online
6. **Painel Administrativo**: Crie interface para gerenciar produtos e pedidos

## 📝 Licença

Livre para usar e modificar conforme necessário.

## 🤝 Suporte

Para dúvidas ou sugestões, entre em contato via WhatsApp: +5581999491400

---

**Desenvolvido com ❤️ para sua loja online**
