# ServeRest - Cypress (Frontend + API)

Automação de testes usando **Cypress + JavaScript** para:

- Frontend: https://front.serverest.dev/
- API: https://serverest.dev/

## ✅ Cenários automatizados

### Frontend (E2E)
1. **Login (cliente) e Logout** (`cypress/e2e/ui/01_login_logout.cy.js`)
2. **Admin cadastra produto via UI** (`cypress/e2e/ui/02_admin_create_product.cy.js`)
3. **Cliente adiciona produto ao carrinho** (`cypress/e2e/ui/03_client_cart_checkout.cy.js`)

### API
1. **Cadastrar usuário e consultar por ID** (`cypress/e2e/api/01_users.cy.js`)
2. **Login com sucesso + login inválido** (`cypress/e2e/api/02_auth.cy.js`)
3. **CRUD de produto (admin)** (`cypress/e2e/api/03_products.cy.js`)

## 🧱 Estrutura / padrões
- **Page Objects (POM)**: seletores e ações encapsulados em `cypress/support/pages/*`.
- **Service Objects (API)**: client e endpoints em `cypress/support/api/*`.

- **Commands**: reuso de ações comuns (`cypress/support/commands.js`)
- **Page Objects leves** (somente para abstrair ações de página sem acoplar demais): `cypress/support/pages/*`

## ▶️ Como executar

### Instalar dependências
```bash
npm install
```

### Rodar tudo (headless)
```bash
npm run cy:run
```

### Rodar somente API
```bash
npm run test:api
```

### Rodar somente UI
```bash
npm run test:ui
```

### Abrir UI do Cypress
```bash
npm run cy:open
```

## CI (GitHub Actions)
Workflow em `.github/workflows/ci.yml` executa os testes a cada push/PR.
