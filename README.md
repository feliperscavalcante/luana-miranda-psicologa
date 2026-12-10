# Luana Miranda | Psicóloga Infantojuvenil

Landing page da psicóloga Luana Miranda (CRP 21/04016), com atendimento em Teresina e União (PI).

- **Domínio:** luanamirandapsicologa.com.br
- **Hospedagem:** GitHub Pages
- **Versão:** 1.8 (publicada no domínio oficial)
- **Desenvolvimento:** Felipe Cavalcante

## Estrutura

```
luana-miranda-psicologa/
├── index.html              Página principal
├── favicon.ico             Ícone da aba do navegador
├── favicon.png
├── apple-touch-icon.png    Ícone ao salvar no celular
├── robots.txt              Orientação para o Google
├── sitemap.xml             Mapa do site para o Google
├── README.md               Este arquivo
└── assets/
    ├── css/style.css       Visual da página
    ├── js/main.js          WhatsApp, linha do tempo e barra fixa no celular
    ├── img/
    │   ├── og-image.jpg    Imagem exibida ao compartilhar o link
    │   ├── logo/           Versões da logo e símbolo
    │   └── fotos/          Fotos em WebP
    └── video/              Trecho de entrevista
```

## Onde alterar

| O que | Arquivo |
| --- | --- |
| Número e mensagem do WhatsApp | `assets/js/main.js` (início do arquivo) |
| Textos | `index.html` |
| Cores e fontes | `assets/css/style.css` (bloco `:root`) |
| Lista de participações na mídia | `index.html`, seção "Na mídia" |
| Medição dos cliques no WhatsApp | `assets/js/main.js` (evento `clique_whatsapp`) e atributo `data-local` de cada botão no `index.html` |

## Pendências para a publicação final

- [x] Trocar o endereço do GitHub pelo domínio nas tags `og:url` e `og:image` do `index.html`
- [x] Criar o arquivo `CNAME` com o domínio (criado pelo GitHub ao configurar o Custom domain)
- [x] Inserir a tag do Google Analytics no `<head>` (G-MY0YCD3XKG)
- [ ] Cadastrar o site no Google Search Console

## Identidade visual

- Cores: #73869d, #f2f1f0, #ebdbd1, #d0a2a3, #ffffff (tons auxiliares de azul para contraste em botões e textos)
- Fontes da web: Cormorant Garamond e Nunito Sans (Google Fonts), no lugar das fontes da marca, que exigem licença de uso na web
