
# 🚀 Classificador de Nível de Herói (Hero Ranker) ⚔️

Sistema simples para classificar o nível de um herói (ou qualquer personagem\!) com base em sua quantidade de Experiência (XP).

-----

## 📋 Requisitos do Desafio

Este projeto foi construído utilizando os seguintes conceitos básicos de programação em JavaScript:

  * **Variáveis**
  * **Operadores** (Lógicos e de Comparação)
  * **Laços de Repetição** (`for`)
  * **Estruturas de Decisão** (`if`, `else if`, `else`)

-----

## 📊 Tabela de Classificação

O nível é determinado pela seguinte faixa de XP.

| XP (Experiência) | Nível (Tier) |
| :--------------: | :----------: |
| $< 1.000$ | **Ferro** |
| $1.001$ - $2.000$ | **Bronze** |
| $2.001$ - $5.000$ | **Prata** |
| $5.001$ - $7.000$ | **Ouro** |
| $7.001$ - $8.000$ | **Platina** |
| $8.001$ - $9.000$ | **Ascendente** |
| $9.001$ - $10.000$ | **Imortal** |
| $\ge 10.001$ | **Radiante** |

-----

## ⚙️ Como o Código Funciona

O script principal (`index.js` ou similar) contém a função `classificarHeroi(nome, xp)` que implementa a lógica de decisão.

A classificação segue uma ordem hierárquica usando a estrutura **`if / else if`** para mapear o XP ao seu nível correspondente.

### 📜 Saída Esperada

O resultado final é uma mensagem clara no terminal:

```
O Herói de nome **[NOME]** está no nível de **[NÍVEL]**
```

**Exemplo de Execução:**

| Entrada (Nome, XP) | Saída |
| :----------------: | :---: |
| "Gimli", 4500 | O Herói de nome **Gimli** está no nível de **Prata** |
| "Sauron", 12000 | O Herói de nome **Sauron** está no nível de **Radiante** |

-----

## 🛠️ Para Executar o Projeto

1.  Salve o código JavaScript fornecido anteriormente em um arquivo (ex: `index.js`).
2.  Execute o arquivo usando Node.js no seu terminal:

<!-- end list -->

```bash
node index.js
```

A saída será a classificação de todos os heróis definidos na lista de teste dentro do código.

