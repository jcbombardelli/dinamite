# Dinamite CLI

A CLI de exemplo com "feature flags", cores e spinners, construída com TypeScript, Node.js e gerenciada por `pnpm`.

## Funcionalidades

-   **Feature Flags**: Ative ou desative funcionalidades da CLI através do arquivo `config.json` sem alterar o código.
-   **Output Colorido**: Utiliza `chalk` para tornar a saída do terminal mais legível e interativa.
-   **Spinners de Carregamento**: Utiliza `ora` para indicar operações em andamento.
-   **Instalável Globalmente**: Pode ser instalado no sistema para ser executado de qualquer diretório.

## Pré-requisitos

-   [Node.js](https://nodejs.org/en/) (versão 14 ou superior)
-   [pnpm](https://pnpm.io/installation) (instalado globalmente)

## Configuração e Instalação

Siga os passos abaixo para configurar, construir e instalar a CLI:

1.  **Clone o repositório (se aplicável) ou navegue até o diretório do projeto:**
    ```bash
    cd /caminho/para/dinamo/cli
    ```

2.  **Instale as dependências:**
    ```bash
    pnpm install
    ```

3.  **Compile o código TypeScript para JavaScript:**
    ```bash
    pnpm run build
    ```
    Isso criará uma pasta `dist/` com os arquivos JavaScript compilados.

4.  **Instale a CLI globalmente:**
    ```bash
    pnpm install -g .
    ```
    O `.` no final indica para instalar o pacote do diretório atual. Isso tornará o comando `dinamite` disponível em qualquer lugar do seu terminal.

## Uso

### Modo Interativo

Se você executar o comando `dinamite` sem nenhum argumento, a CLI entrará em modo interativo. Um menu aparecerá listando todas as funcionalidades ativas, permitindo que você escolha qual executar.

```bash
dinamite
```

### Executando comandos

Após a instalação global, você pode executar os comandos da CLI diretamente:

```bash
dinamite --help
```

Isso mostrará a versão da CLI e os comandos disponíveis.

### Comandos de Exemplo

-   **`dinamite hello`**:
    Executa a funcionalidade `hello`. Se a flag estiver ativa no `config.json`, você verá um spinner e uma mensagem colorida.

-   **`dinamite date`**:
    Executa a funcionalidade `date`. Inicialmente, esta funcionalidade está desativada no `config.json`. Se você tentar executá-la, a CLI não a reconhecerá.

### Gerenciando Feature Flags

As funcionalidades são controladas pelo arquivo `config.json` na raiz do projeto.

1.  **Abra o arquivo `config.json`:**
    ```json
    {
      "features": {
        "hello": {
          "enabled": true,
          "description": "Prints a greeting message."
        },
        "date": {
          "enabled": false,
          "description": "Displays the current date."
        }
      }
    }
    ```

2.  **Para ativar a funcionalidade `date`**:
    Altere `"enabled": false` para `"enabled": true` na seção `"date"`.

    ```json
    {
      "features": {
        "hello": {
          "enabled": true,
          "description": "Prints a greeting message."
        },
        "date": {
          "enabled": true,
          "description": "Displays the current date."
        }
      }
    }
    ```

3.  **Execute o comando `date` novamente:**
    ```bash
    dinamite date
    ```
    Agora, o comando `date` deve ser reconhecido e executado, mostrando a data atual com um spinner e cores.

**Nota:** As alterações no `config.json` são aplicadas imediatamente sem a necessidade de recompilar ou reinstalar a CLI, pois o arquivo é lido em tempo de execução. No entanto, se você modificar o código TypeScript, precisará rodar `pnpm run build` novamente.
