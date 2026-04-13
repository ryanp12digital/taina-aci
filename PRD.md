# Landing Page Dra. Tainã Aci - Obesidade
**Guia Completo de Desenvolvimento**  
**Data: 07/04/2026** | **Responsável: Ryan Santiago** | **Base: PRD + Briefing [ppl-ai-file-upload.s3.amazonaws](https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/157514450/cb5a787e-badd-4f33-a1eb-673d9ffb8aed/P12-_-Taina-Aci-Endocrino-Briefing-Inicial-1a-reuniao-2026_03_31-09_32-GMT-03_00-Anotacoes-do-Gemini.md)**

Arquivo .md completo para iniciar desenvolvimento da landing page. Inclui design system alinhado ao perfil da Dra. Tainã Aci (90% público feminino, foco em confiança científica e acolhimento).

## 📋 Visão Geral do Projeto

**Objetivo**: Captar leads qualificados para programa de 6 meses (particular) focado em obesidade.  
**Estrutura**: Hero → Dor → Solução → Provas → Quiz/Filtro → CTA Final  
**Público**: Executivos 31-50 anos (22% homens) + Mulheres menopausa (78%) [ppl-ai-file-upload.s3.amazonaws](https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/157514450/cb5a787e-badd-4f33-a1eb-673d9ffb8aed/P12-_-Taina-Aci-Endocrino-Briefing-Inicial-1a-reuniao-2026_03_31-09_32-GMT-03_00-Anotacoes-do-Gemini.md)
**KPIs**: >10% conversão em agendamentos qualificados [ppl-ai-file-upload.s3.amazonaws](https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/157514450/cb5a787e-badd-4f33-a1eb-673d9ffb8aed/P12-_-Taina-Aci-Endocrino-Briefing-Inicial-1a-reuniao-2026_03_31-09_32-GMT-03_00-Anotacoes-do-Gemini.md)

## 🎨 Design System

### Paleta de Cores
```markdown
Primárias:
├── Branco (#FFFFFF)      - Fundo principal
├── Cinza Claro (#F8F9FA) - Seções alternadas  
├── Verde Saúde (#28A745) - CTAs principais ✅
├── Azul Confiança (#007BFF) - Links, scanner 🔷
├── Rosa Acolhedor (#E91E63) - Destaques femininos 💖 (10% uso)
└── Preto Suave (#212529)  - Textos principais

Gradiente Hero: #28A745 → #20C997
```

### Tipografia
```
Títulos: Montserrat Bold
├── H1: 48px desktop / 32px mobile
├── H2: 36px / 24px

Corpo: Open Sans Regular
├── Body: 16px / 14px mobile
└── Line-height: 1.6
```

### Componentes
```
Botões:
├── Primário: Verde (#28A745), radius 12px, sombra
├── Secundário: Azul (#007BFF), outline
└── Tamanho: padding 16x32px

Cards: radius 8px, sombra sutil
Espaçamentos: 80px seções (40px mobile)
```

## 📄 Estrutura das Seções

### 1. Hero Section
```
BACKGROUND: Gradiente verde
H1: "Perca Peso de Verdade SEM Efeito Sanfona"
Subtítulo: "Programa 6 meses: Endocrino + Nutricionista + Scanner Corporal"
CTA Principal: "Agende Consulta Inicial" [VERDE]
Imagem: Scanner corporal before/after
Palavras-chave: Ozempic, Mounjaro, Wegovy
```

### 2. Dor do Paciente
```
2 Cards lado a lado:
├── Persona 1: "Executivo Supercansado"
│   ├── Trabalho > Saúde → Ganho peso
│   └── "Precisa de resultados semanais"
└── Persona 2: "Mulher Menopausa"
    ├── Hormônios + sanfona + frustração
    └── "Quer acolhimento + ciência"
```

### 3. Solução Única
```
3 Cards:
├── "Scanner Corporal 3D" - Before/after real
├── "Acompanhamento 6 Meses" - Particular
└── "Medicamentos + Nutri" - Ozempic/Wegovy
```

### 4. Provas Sociais
```
Vídeos Instagram @taina.aci destaques[file:1]
"78% mulheres transformadas" [estatística]
Carrossel 3 depoimentos reais
```

### 5. Quiz Filtro (Lead Magnet)
```
5 perguntas rápidas:
1. "Já fez tratamento para obesidade?" 
2. "Precisa de relatório para convênio?" [FILTRO]
3. "Interessado em Ozempic/Mounjaro?"
4. "Prefere online ou presencial?"
5. Nome + WhatsApp + Email
```

### 6. CTA Final
```
"Últimas vagas do mês"
Formulário + WhatsApp flutuante
Garantia: "Resultados ou devolvemos"
```

## 📱 Layout Mobile-First

```
[HEADER FIXO: Logo + Menu hambúrguer]

HERO
┌─────────────────┐
│  H1 48px        │ ← Scroll suave
│  Subtítulo      │
│  [CTA VERDE]    │
│  Imagem Scanner │
└─────────────────┘

SEÇÕES 80px spacing
┌───────────────┐
│   2 Cards     │
│ Exec/Menopausa│
└───────────────┘

┌───────────────┐
│ 3 Cards Solução│
└───────────────┘

DEPOIMENTOS
┌─────────────────┐
│  VÍDEO 1        │ ← Auto-play muted
│  "Perdi 18kg"   │
└─────────────────┘

QUIZ
┌─────────────────┐
│  Pergunta 1/5   │
│  [Sim] [Não]    │
└─────────────────┘

CTA FINAL
┌─────────────────┐
│  "Agende agora" │
│  Formulário     │
│  WhatsApp ▷     │
└─────────────────┘
```

## 🔤 Copy Sugerida (Base PRD)

```
HERO:
"Chega de efeito sanfona e frustração!
Programa comprovado de 6 meses com:
✅ Endocrinologista especialista
✅ Nutricionista parceira
✅ Scanner corporal 3D 
✅ Ozempic/Mounjaro/Wegovy"

CARDS PERSONAS:
"Você é executiva(o) 31-50 anos?
Trabalha demais → Ganha peso → 
Quer solução DEFINITIVA?"

QUIZ:
"Precisa de relatório para reembolso 
do plano de saúde?" [CRÍTICO filtro convênio]
```

## 🚀 Próximos Passos

```
1. Figma [3 dias]
   └── Importar este .md como spec

2. Assets [paralelo]
   ├── Vídeos Instagram destaques[file:1]
   ├── Fotos scanner corporal
   └── Logo "Dra. Tainã Aci"

3. Desenvolvimento [5 dias]
   ├── HTML/CSS/JS vanilla ou Webflow
   └── Formulário → Novo CRM

4. Testes A/B [2 dias]
   ├── Versão homens (azul)
   └── Versão mulheres (rosa sutil)

5. Deploy + Tracking
   ├── Google Tag Manager
   └── Meta Pixel + Google Ads
```

## 📊 Checklist Desenvolvimento

- [ ] Design system implementado
- [ ] Hero otimizado mobile 
- [ ] Quiz com 5 perguntas filtro
- [ ] Vídeos depoimentos embed
- [ ] Formulário CRM integrado
- [ ] WhatsApp flutuante
- [ ] SEO palavras-chave (obesidade, Ozempic SP)
- [ ] Testes velocidade <3s
- [ ] Acessibilidade WCAG AA

**Referências**: Briefing [ppl-ai-file-upload.s3.amazonaws](https://ppl-ai-file-upload.s3.amazonaws.com/web/direct-files/attachments/157514450/cb5a787e-badd-4f33-a1eb-673d9ffb8aed/P12-_-Taina-Aci-Endocrino-Briefing-Inicial-1a-reuniao-2026_03_31-09_32-GMT-03_00-Anotacoes-do-Gemini.md) | Site tainaaci.com.br [tainaaci.com](https://tainaaci.com.br) | Instagram @taina.aci [instagram](https://www.instagram.com/p/C-05UTOuUA6/)

***

**Copie este .md para sua pasta de projeto e comece!** 🚀