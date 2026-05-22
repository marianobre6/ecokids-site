# Eco Kids

Eco Kids é um site educativo para crianças de 5 a 7 anos aprenderem sobre sustentabilidade de um jeito simples, colorido e interativo.

O projeto tem oficinas práticas, dicas sustentáveis e um jogo de separação do lixo. Ele também tem leitura em voz alta para ajudar crianças com dificuldade de leitura, baixa visão ou deficiência visual.

## Como instalar

Antes de começar, instale o Node.js. Depois, abra esta pasta no terminal e rode:

```bash
npm install
```

## Como rodar o projeto

Para abrir o site em modo de desenvolvimento:

```bash
npm run dev
```

Depois, acesse o endereço mostrado no terminal.

## Como gerar a versão final

Para criar os arquivos finais do site:

```bash
npm run build
```

Para testar a versão final localmente:

```bash
npm run preview
```

## Tecnologias usadas

- React
- Vite
- TypeScript
- CSS responsivo
- Componentes reutilizáveis
- Recurso de aplicativo offline
- Web Speech API do navegador

## Por que a acessibilidade foi incluída

A acessibilidade ajuda mais crianças a participarem. O Eco Kids usa botões grandes, bom contraste, textos curtos, foco visível para navegação por teclado e leitura em voz alta.

Assim, crianças com dificuldade de leitura, deficiência visual ou dificuldade de concentração podem acompanhar melhor o conteúdo.

## Como funciona a leitura em voz alta

Cada página tem os botões **Ler página em voz alta** e **Parar leitura**.

Quando a criança ou o adulto clica para ler, o site usa a Web Speech API, que é um recurso do próprio navegador. A leitura tenta usar voz em português do Brasil quando disponível.

## Como funciona o jogo educativo

No jogo **Ajude a separar o lixo!**, a criança escolhe um item e depois escolhe a lixeira correta.

O jogo usa programação para reagir aos cliques, contar pontos, mostrar mensagens de acerto ou tentativa e reiniciar quando necessário.

## Funcionamento offline

Depois de instalado e carregado no navegador, o projeto salva os arquivos principais localmente. Assim, ele pode continuar funcionando sem internet.

O site não usa banco de dados, login ou APIs online durante o uso.
