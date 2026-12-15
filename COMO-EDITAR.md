# Como Atualizar o Site — Dalmanuta Projetos e Interiores

Este site foi construído em **HTML, CSS e JavaScript puros** para carregar rápido no celular, ter alta nota no Google PageSpeed e permitir que qualquer pessoa da equipe atualize preços, contatos, modelos e dúvidas frequentes sem mexer no layout.

---

## 1. Onde trocar preços, WhatsApp, modelos e FAQ

Abra apenas o arquivo **[`js/dados-site.js`](js/dados-site.js)** em qualquer editor de texto (ou direto no GitHub):

1. **WhatsApp, Instagram, E-mail, CNPJ e CAU (`contato`):**
   - Troque `whatsappNumero` pelo número com `55` + DDD (apenas dígitos, ex.: `"5511999998888"`). Todos os botões do site, calculadoras e o botão flutuante do celular passarão a enviar as mensagens prontas para esse número automaticamente.
   - Atualize `whatsappExibicao`, `instagramHandle`, `email`, `cnpj` e `registroCau`.
2. **Preços de Casas (`pacotesCasa`) e Ambientes (`pacotesAmbientes`):**
   - Altere os números em `precoCasa`, `adicionalInteriores`, `preco1a3` ou `preco4Mais`. Os cartões e as calculadoras atualizam sozinhos.
3. **Prazos e Revisões (`condicoesEntrega`):**
   - Quando definir um prazo e número fixo de revisões, mude `exibirNumerosFixos` para `true` e edite os textos.
4. **Modelos do Portfólio (`modelos`):**
   - Para adicionar uma nova casa ou ambiente-modelo, salve a imagem `.webp` ou `.jpg` em `assets/imagens/` e duplique um bloco dentro da lista `modelos` (mantenha `seloImagem: "Estudo em 3D"` para estudos em 3D, conforme página 08 do Manual da Marca).
5. **Perguntas Frequentes (`faq`):**
   - Adicione, edite ou remova perguntas na lista `faq`. Elas aparecem na página inicial e na página `faq.html`.
6. **Google Analytics e Meta Pixel (`analytics`):**
   - Basta colar o código `G-...` em `ga4Id` para ativar a medição após o aceite do aviso de cookies.

---

## 2. Estrutura de Pastas

- `index.html` — Página inicial na ordem de conversão do briefing (com Hero em camadas, calculadoras, Maquete Explodida em 3 camadas e Raio-X Prancha ↔ 3D).
- `casas.html` — Detalhamento do pacote de casa sob medida.
- `interiores.html` — Interiores da casa toda ou ambientes avulsos.
- `como-funciona.html` — Passo a passo do atendimento online, RRT e orientação sobre prefeitura.
- `modelos.html` — Portfólio filtrável de casas e ambientes-modelo.
- `sobre.html` — História de Dalmanuta (Marcos 8:10) e responsabilidade técnica.
- `faq.html` — Central de perguntas frequentes com busca instantânea.
- `briefing.html` — Formulário pós-compra para o cliente enviar medidas, fotos e referências.
- `termos.html` — Escopo técnico, desistência em 7 dias (CDC) e privacidade (LGPD).
- `identidade-visual/` — Pacote completo oficial da marca (`Manual.pdf`, logos, templates PPTX/SVG/PDF e fontes).
