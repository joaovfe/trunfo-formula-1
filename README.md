## Trunfo Fórmula 1 (React Native + Expo, TypeScript)

Projeto de demonstração de cartas de pilotos de Fórmula 1 no estilo Super Trunfo. Implementado com Expo (React Native), TypeScript e uma arquitetura simples em camadas seguindo MVVM e princípios de Clean Code.

### Requisitos

- Node.js 18+ (recomendado) ou 20+
- npm 9+ (ou yarn/pnpm, se preferir)
- Expo CLI via npx (não é necessário instalar globalmente)
- Expo Go no dispositivo móvel (Android/iOS) para execução no aparelho físico

### Instalação

No diretório do projeto:

```bash
npm install
```

### Execução

- Executar o servidor Metro:

```bash
npm start
# ou
npx expo start
```

- Executar no Android (emulador ou dispositivo conectado):

```bash
npm run android
```

- Executar no navegador (preview web):

```bash
npm run web
```

- Se o dispositivo não estiver na mesma rede local ou a detecção LAN falhar, use túnel:

```bash
npx expo start --tunnel
```

Abra o Expo Go no celular e escaneie o QR code exibido no terminal/DevTools.

### Estrutura do Projeto

```
.
├─ assets/
│  └─ pilots/                # Imagens locais dos pilotos (png/jpg)
├─ src/
│  ├─ data/
│  │  └─ pilots.js           # Base de dados estática (JS) utilizando require(...) para imagens locais
│  ├─ domain/
│  │  └─ entities/
│  │     └─ Pilot.ts         # Tipagem da entidade Pilot (TypeScript)
│  └─ presentation/
│     ├─ components/
│     │  └─ PilotCard.tsx    # Componente de UI para exibir uma carta de piloto
│     ├─ screens/
│     │  └─ PilotsScreen.tsx # Tela: carrossel horizontal com as cartas e indicadores de página
│     └─ viewmodels/
│        └─ PilotsViewModel.ts # Hook ViewModel que fornece dados normalizados para a View
├─ App.tsx                    # Bootstrap da aplicação; SafeAreaProvider e tela principal
├─ package.json
└─ tsconfig.json
```

### Arquitetura e Fluxo (MVVM)

- Domain
  - `src/domain/entities/Pilot.ts` define a interface `Pilot`. Mantém a aplicação desacoplada de detalhes de UI e dados.

- Data
  - `src/data/pilots.js` fornece dados estáticos. As imagens são referenciadas com `require("../../assets/pilots/arquivo.png")` para permitir empacotamento pelo bundler do React Native.

- Presentation
  - `src/presentation/viewmodels/PilotsViewModel.ts` expõe `usePilotsViewModel`, hook que normaliza e entrega a lista de `Pilot` para a UI.
  - `src/presentation/components/PilotCard.tsx` renderiza a carta com nome, descrição, equipe, país, estrelas e imagem.
  - `src/presentation/screens/PilotsScreen.tsx` implementa um carrossel horizontal com `FlatList` e indicadores de página.

### UI e Estilos

- O layout usa componentes básicos do React Native: `View`, `Text`, `Image`, `FlatList`.
- Estilização com `StyleSheet.create` para manter organização e performance.
- Estrelas renderizadas via repetição do caractere de estrela.
- Carrossel: `FlatList` horizontal com `pagingEnabled` e cálculo do índice ativo em `onMomentumScrollEnd`.

### Safe Area

- A aplicação utiliza `react-native-safe-area-context`.
- `App.tsx` envolve a aplicação em `SafeAreaProvider` e usa `SafeAreaView` para respeitar áreas seguras em iOS e Android.

### Dados e Imagens Locais

- As imagens dos pilotos devem estar em `assets/pilots/`.
- Referências no `src/data/pilots.js` usam `require(...)` com caminho relativo fixo.
- Ajuste o nome do arquivo no `require(...)` conforme o arquivo existente no diretório de assets.
- O bundler requer caminhos estáticos em `require(...)` (não usar concatenação dinâmica).

Exemplo de entrada no `src/data/pilots.js`:

```js
export default [
  {
    id: 1,
    name: "Max Verstappen",
    description: "...",
    country: "Netherlands",
    team: "Red Bull Racing",
    stars: 5,
    image: require("../../assets/pilots/verstappen.png"),
  },
];
```

### TypeScript

- `tsconfig.json` habilita `jsx: react-jsx` e `allowJs: true` para permitir importar o arquivo `pilots.js` diretamente.
- A entidade `Pilot` usa `ImageSourcePropType` em `image` para aceitar tanto imagens locais (`require`) quanto remotas.

### Scripts Disponíveis

- `npm start` – inicia o bundler do Expo.
- `npm run android` – inicia o projeto em um emulador/dispositivo Android.
- `npm run web` – inicia a versão web (preview, não substitui apps nativos).

### Resolução de Problemas

- Erro de asset não encontrado (ex.: Unable to resolve ../../assets/pilots/arquivo.png)
  - Verifique se o arquivo existe no caminho informado.
  - Nomes de arquivo e extensões devem corresponder exatamente.
  - Reinicie o bundler com limpeza de cache:
    ```bash
    npx expo start -c
    ```

- Dispositivo não conecta via LAN
  - Use `npx expo start --tunnel` e permita o firewall do sistema.

- Tipos/TypeScript
  - Caso encontre erros de tipos em bibliotecas de terceiros, habilite `skipLibCheck` no `tsconfig.json` (já configurado).

### Extensões Futuras

- Efeitos de parallax no carrossel.
- Animações de transição entre cartas.
- Separação adicional de camadas (interfaces de repositório, casos de uso explícitos) caso o escopo cresça.


