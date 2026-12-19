# Calculadora em React

Uma calculadora simples construída em React com foco em separação de responsabilidades, tratando inserções e casos de borda.

## Funcionalidades

- Operações básicas: adição (`+`), subtração (`–`), multiplicação (`x`) e divisão (`/`).
- Limpeza completa do visor e do último resultado (`C`).
- Controle de casos de borda na digitação via `handleCalculatorInserts`:
  - Troca de operador ao clicar em dois operadores consecutivos.
  - Tratamento de estado `Error` e continuação/reinício após um resultado anterior.
  - Inserção de `0` antes de um operador quando a calculadora começa do zero.
- Layout em grade com componentes `Input` e `Button`.

## Estrutura do projeto

- `src/App.js`: gerencia o estado (`currentNumber` e `lastResult`), os handlers e a grade de botões.
- `src/scripts/handleCalculatorInserts.js`: função pura responsável por validar e montar a próxima string do visor.
- `src/components/Input`: exibe o valor atual da calculadora.
- `src/components/Button`: botão reutilizável para dígitos, operadores, `C` e `=`.
