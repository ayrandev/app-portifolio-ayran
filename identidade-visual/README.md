# Identidade visual · AV Soluções Digitais

Referência das cores, fontes e da logo usadas no site. Os valores abaixo são os mesmos de `FRONTEND-PORTIFOLIO/src/index.css`.

## Logo

Monograma **AV** dentro de um chip (placa eletrônica), em formas chapadas, sem sombra.

| Arquivo | Uso |
|---|---|
| `logo-av.svg` | Arquivo-fonte vetorial. Use para gerar qualquer tamanho. |
| `logo-av-512.png` | 512 × 512 px, fundo opaco. Ícone da Play Store e redes sociais. |
| `logo-av-sem-fundo.svg` | Só o chip, com fundo transparente e recortado rente. Para menu, rodapé e qualquer lugar sobre outra cor. |
| `../FRONTEND-PORTIFOLIO/public/logo-av.svg` | Cópia sem fundo usada no menu e no rodapé do site (48 px). |
| `../FRONTEND-PORTIFOLIO/public/Logo_Ayran.png` | Versão com fundo, usada como favicon do site. |

Regras
- Fundo sempre verde-petróleo `#032F33`, em quadrado cheio. Os cantos arredondados ficam por conta de cada plataforma.
- Não aplicar sombra, brilho nem contorno extra na logo.
- Sem fundo transparente: o ícone do app exige fundo opaco.

Cores da logo
- Fundo `#032F33`
- Corpo do chip `#05383C`
- Contorno e pinos `#00D1A0`
- Letras A e V `#F4FBF8`

## Cores do site

| Papel | Tema escuro | Tema claro |
|---|---|---|
| Fundo da página (`canvas`) | `#0A0E0D` | `#F6F8F7` |
| Cartões e painéis (`surface`) | `#101613` | `#FFFFFF` |
| Texto principal (`ink`) | `#E5E7EB` | `#0B0F0E` |
| Texto secundário (`subtle`) | `#9CA3AF` | `#5B6461` |
| Linhas e bordas (`line`) | branco 10% | `#E1E5E3` |
| Cor de destaque (`accent`) | `#00D1A0` | `#048F6E` |
| Destaque secundário (`accent-2`) | `#22D3EE` | `#0891B2` |

O destaque verde-água `#00D1A0` é a cor da marca: botões principais, ícones, etiquetas e linhas de ênfase. Texto sobre botão verde é preto.

## Tipografia

- **Títulos:** Space Grotesk, pesos 500 a 700, espaçamento entre letras levemente fechado (`-0.02em`).
- **Texto corrido:** Inter, pesos 300 a 600.
- **Detalhes técnicos** (domínios, etiquetas de tecnologia): fonte monoespaçada do sistema.

Ambas vêm do Google Fonts (ver `index.html`).

## Estilo

- Minimalista e tecnológico: formas chapadas, bordas finas de 1 px, muito espaço em branco.
- Fundo escuro com brilhos suaves verde-água e uma grade discreta (`TechBackground`).
- Capturas dos projetos dentro de uma moldura de navegador, com o endereço real do site.
- Tema claro e escuro, com troca pelo botão no menu.
- Textos sem preço: o convite é sempre "Solicitar orçamento" pelo WhatsApp.

## Peças geradas

- Ícone da loja: `logo-av-512.png` (512 × 512 px).
- Imagem de cabeçalho da página do desenvolvedor na Play Store: 4096 × 2304 px, JPEG de 24 bits, fundo verde-petróleo com a logo, "AV Soluções Digitais" e a frase "Sites, apps, sistemas e soluções digitais sob medida". A versão atual ainda usa a logo antiga e pode ser refeita com a nova.
