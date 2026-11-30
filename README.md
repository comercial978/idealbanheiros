# Ideal Banheiros - Escopo do novo site

Repositório de planejamento da reformulação do site institucional da **Ideal Banheiros**, empresa de locação de banheiros químicos e contêineres em Uberaba/MG.

## Objetivo

Transformar o site atual em um canal comercial claro, rápido e confiável, com foco em facilitar a escolha do serviço e a solicitação de orçamento por WhatsApp ou formulário.

## Documentação

- [Escopo do projeto](docs/ESCOPO_PROJETO.md)
- [Backlog inicial](docs/BACKLOG_INICIAL.md)
- [Briefing e materiais pendentes](docs/BRIEFING_E_MATERIAIS.md)
- [Decisões e premissas](docs/DECISOES_E_PREMISSAS.md)

## Diretrizes já definidas

- Site enxuto, responsivo e orientado à conversão.
- Oferta limitada à **locação de banheiros químicos e contêineres**.
- Referência de organização: Mais Módulos, sem reproduzir o volume de catálogo, o discurso industrial ou as ofertas de fabricação e venda.
- Preservação das cores azul, vermelho e branco da marca, com hierarquia e legibilidade atualizadas.
- Correção prioritária do fluxo de contato, da navegação móvel, do SEO básico e do desempenho das imagens.
- Domínio de produção: `https://idealbanheiros.com.br/`.

## Implementação

O site foi implementado como uma experiência estática, sem dependências de execução:

- `index.html`: página institucional completa;
- `styles.css`: identidade visual e responsividade;
- `script.js`: menu móvel, galeria, eventos e orçamento pelo WhatsApp;
- `politica-de-privacidade.html`: política de tratamento de dados;
- `404.html`: página de erro;
- `assets/`: marca e imagens reais otimizadas em WebP;
- `robots.txt` e `sitemap.xml`: base de indexação.

**Prévia pública:** https://comercial978.github.io/idealbanheiros/

### Executar localmente

Sirva a raiz do repositório com qualquer servidor HTTP estático. Exemplo:

```powershell
python -m http.server 4173
```

Depois acesse `http://localhost:4173/`.

### Publicação

Copie os arquivos da raiz e a pasta `assets` para a hospedagem de `idealbanheiros.com.br`, preservando a estrutura de caminhos. Antes de substituir o site atual, confirme os dados comerciais, faça o teste real do WhatsApp/formulário e mantenha uma cópia da versão anterior para retorno.
