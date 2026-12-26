# Orientações para agentes

Consulte [CONTRIBUTING.md](CONTRIBUTING.md) e [arquitetura](docs/architecture.md) para as convenções e os contratos completos.

## Mapa

- `src/types.ts`: contratos de estado e comandos.
- `src/domain.ts`: validação, regras, cálculos e backup.
- `src/repository.ts`: persistência e transações IndexedDB.
- `src/App.tsx`: coordenação da interface, comandos e comunicação entre abas.
- `src/pages/`: telas de treino, alimentação e histórico.
- `src/*.test.ts` e `e2e/`: testes de domínio, persistência e navegador.

## Invariantes

- A aplicação usa IndexedDB no navegador, sem backend próprio. Componentes não escrevem diretamente no banco.
- Backups contêm `AppState` com `schemaVersion: 1`; `MAX_BACKUP_BYTES` limita o JSON a 20 MiB em UTF-8.
- Preserve a separação entre os bancos e canais `personal` e `demo`; dados demonstrativos são fictícios.
- URLs de assets montadas em JavaScript usam `import.meta.env.BASE_URL` para funcionar em `/fitness-lab/`.
- Preserve os snapshots históricos em `Session` e `Meal`: editar rotinas ou alimentos não altera registros anteriores.
- `BroadcastChannel` avisa outras abas do mesmo modo após gravação; não sincroniza dispositivos.

## Verificação pré-PR

`check` executa testes unitários e build; a formatação é verificada separadamente. Para a sequência completa, incluindo o build no subdiretório do Pages:

```sh
npm run format:check && npm run check && npm run test:e2e && npm run build -- --base=/fitness-lab/ && npm run test:pages
```
