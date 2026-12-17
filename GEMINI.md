# Nisa Moda Fitness — Guia de Contexto do Projeto

Este arquivo documenta toda a arquitetura, regras de marca, fluxo de publicação e convenções do e-commerce da **Nisa Moda Fitness**, garantindo continuidade perfeita em qualquer computador ou nova conversa.

---

## 1. Visão Geral & Deploy

- **Site no ar:** https://nisa-moda.vercel.app
- **Repositório GitHub:** https://github.com/guilheeme1108-prog/nisa-moda (branch `master`)
- **Hospedagem:** Vercel com deploy automático a cada `git push origin master`.
- **Stack:** Site estático puro (`HTML5`, `CSS3`, `JavaScript` vanilla) — sem build step, sem framework, sem banco de dados externo.
- **Idioma de atendimento:** Português do Brasil (`pt-BR`).

### Arquivos principais
- `index.html` — Estrutura da página (Cabeçalho, Hero, Diferenciais, Coleções em Destaque, Vitrine/Catálogo, Sobre Nós, Rodapé, Drawer da Sacola e Modal de Produto).
- `styles.css` — Estilos globais, paleta de cores, tipografia e responsividade (desktop, tablet e mobile).
- `script.js` — Catálogo `PRODUCTS`, gerenciamento de cores/tamanhos/estoque, busca sem acento, sacola em `localStorage`, checkout via WhatsApp e slideshow da capa (`HERO_SLIDES`).
- `img/` — Imagens otimizadas organizadas por peça em pastas `kebab-case`.

---

## 2. Identidade Visual & Regras Estritas da Marca

### Paleta de Cores (`:root` em `styles.css`)
- Fundo principal (`--bg-main`): `#F7F5F2` (Off-white / Creme)
- Fundo secundário / Capa (`--bg-sec`): `#E8DED5` — RGB `(232, 222, 213)` (Bege nude)
- Texto principal / Botões (`--text-main` / `--btn-bg`): `#171717` (Preto sofisticado)
- Detalhes (`--details`): `#A99A8E` (Taupe / Fendi)
- Destaque (`--highlight`): `#B88F88` (Rosé queimado)

### Tipografia (Google Fonts)
- Títulos: `Playfair Display` (serif)
- Detalhes cursivos: `Alex Brush` (script)
- Corpo e UI: `Montserrat` (sans-serif)
- Ícones: Phosphor Icons (`@phosphor-icons/web`)

### Restrições obrigatórias (NUNCA quebrar)
1. **Menu do Cabeçalho:** Deve conter **APENAS** os 4 links: `INÍCIO`, `PRODUTOS`, `SOBRE NÓS`, `CONTATO` (nunca adicionar "Coleções" no menu do topo).
2. **Sem barra de "Frete Grátis":** Não adicionar faixa promocional de frete grátis no topo.
3. **Assinatura no Rodapé:** Manter a faixa minimalista `.footer-bottom`: `© 2026 Nisa Moda Fitness · desenvolvido por Guilherme Seixas`.
4. **Codificação UTF-8 pura (sem BOM):** No Windows PowerShell 5.1, **NUNCA** usar `Get-Content ... | Set-Content -Encoding UTF8` em arquivos existentes, pois corrompe os acentos portugueses (*mojibake*). Sempre editar com ferramentas que preservam UTF-8 puro.
5. **Cache-buster:** Sempre incrementar o parâmetro `?v=` em `styles.css?v=...` e `script.js?v=...` no `index.html` após alterações, para que o navegador carregue a versão nova imediatamente.

---

## 3. Contatos Oficiais da Loja

- **Fundadoras:** Nathalia e Isabela (história completa na seção `#sobre-nos` do `index.html`)
- **Instagram:** `@_usenisa` (`https://instagram.com/_usenisa`)
- **WhatsApp (Rodapé e Checkout da Sacola):** `(79) 99987-3947` (`5579999873947`)
- **E-mail:** `Usenisa_@hotmail.com`

---

## 4. Catálogo, Estoque e Imagens

### Como funciona o catálogo (`script.js`)
- Todos os produtos ficam no array `PRODUCTS` em `script.js`.
- **Estoque por cor/tamanho:** Objeto `stock` dentro de cada cor (ex.: `stock: { P: 1, M: 2 }`).
  - Quando uma cor/tamanho esgota, remover a chave ou deixar `stock: {}`.
  - Se todas as cores de um produto tiverem `stock: {}`, o card exibe automaticamente o selo **ESGOTADO**, foto suavizada, tamanhos riscados e botão desabilitado.
  - A vitrine ordena automaticamente os produtos **disponíveis primeiro** e os **esgotados abaixo**.
  - Cada card abre automaticamente na **primeira cor disponível** em estoque.
  - A sacola (`localStorage` chave `nisa_cart_v1`) remove automaticamente itens esgotados ao carregar a página e impede adicionar acima do limite de estoque.
- **Busca:** Usa `normalizeSearchText()` para ignorar acentos, cedilha e maiúsculas/minúsculas (e seleciona automaticamente a cor buscada se corresponder).
- **Short com bolso lateral:** Não vender separado (apenas como `Conjunto com Bolso Lateral`).
- **Combos (2 peças):** Valor calculado como `preço individual x 2` (só manter disponível se ambas as cores do combo tiverem estoque).

### Padrão de Imagens (`img/`)
- Formato web: `.jpg` (largura máxima `1400px`, qualidade `86`, orientação EXIF corrigida com `ImageOps.exif_transpose`).
- Fotos enviadas do iPhone em `.heic` devem ser convertidas para `.jpg` (usando `pillow-heif` + `PIL`) e os `.heic` soltos devem ser removidos após a conversão.
- Estrutura atual de pastas em `img/`:
  - `casaquinho/`
  - `conjunto-3-pecas/`
  - `conjunto-body/`
  - `conjunto-calca/`
  - `conjunto-flare/`
  - `conjunto-com-bolso/`
  - `conjunto-corrida/`
  - `macacao-duo/`
  - `macacao-longo/`
  - `top-frente-u/`
  - `blusa-dry-fit/`
  - `short-com-bolso-lateral/`

### Capa (Hero Slideshow)
- Exibe as fotos da coleção atual alternando automaticamente (`HERO_SLIDES` em `script.js`):
  - **Desktop (`> 900px`):** 2 fotos verticais `9:16` lado a lado com crossfade suave, etiqueta clicável que abre o produto correspondente e controles de voltar/avançar.
  - **Celular/Tablet (`<= 900px`):** 1 foto vertical por vez com suporte a arrastar (*swipe*).

---

## 5. Checklist Rápido de Publicação

1. Fazer as alterações em `index.html`, `styles.css` e/ou `script.js`.
2. Atualizar o `?v=` de `styles.css` e `script.js` no `index.html`.
3. Validar que não há caminhos de imagem quebrados nem caracteres corrompidos (*mojibake*).
4. Rodar:
   ```powershell
   git add .
   git commit -m "descricao clara da alteracao"
   git push origin master
   ```
5. Conferir em https://nisa-moda.vercel.app (com `Ctrl + F5`).
