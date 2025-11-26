# Estrutura do Projeto PizzaRoma

## 📁 Organização de Pastas

```
pizzaroma_cra/
├── public/
│   └── index.html          # HTML principal com integração VLibras
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Header/        # Cabeçalho da aplicação
│   │   ├── Footer/        # Rodapé da aplicação
│   │   ├── VLibras/       # Componente de integração VLibras
│   │   └── index.js       # Exportações centralizadas
│   ├── pages/             # Páginas da aplicação
│   │   └── Home/          # Página inicial
│   ├── services/          # Serviços e APIs (futuro)
│   ├── utils/             # Funções utilitárias (futuro)
│   ├── styles/            # Estilos globais (futuro)
│   ├── assets/            # Imagens, ícones, etc. (futuro)
│   ├── App.js             # Componente principal
│   ├── App.css            # Estilos do App
│   ├── index.js           # Ponto de entrada
│   └── index.css          # Estilos globais
└── package.json
```

## 🎯 Componentes Criados

### Header
- Navegação principal
- Logo da PizzaRoma
- Links de navegação

### Footer
- Informações de copyright
- Nota sobre acessibilidade

### VLibras
- Componente React para integração com VLibras
- Inicializa o widget automaticamente

### Home
- Página inicial com hero section
- Cards de características do restaurante

## ♿ Acessibilidade - VLibras

O VLibras está configurado de duas formas:

1. **No `public/index.html`**: Script direto do VLibras para garantir carregamento
2. **No componente `VLibras.js`**: Componente React que inicializa o widget

O VLibras fornece tradução automática para Libras, melhorando a acessibilidade do site.

## 🚀 Próximos Passos Sugeridos

- Criar página de Cardápio
- Implementar carrinho de compras
- Adicionar sistema de roteamento (React Router)
- Criar serviços para API
- Adicionar mais componentes reutilizáveis

