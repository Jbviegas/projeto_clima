# 🌤️ Projeto Clima — Weather App

Aplicação web desenvolvida em **HTML, CSS e JavaScript puro** que consome a API pública **Open-Meteo** para exibir:

- Clima atual
- Previsão dos próximos 7 dias
- Alteração automática de tema (dia/noite)
- Testes automatizados com Jest
- Documentação com JSDoc
- Boas práticas de segurança, ética e licenciamento

---

## 📷 Demonstração

O usuário digita o nome de uma cidade e o sistema retorna:

- Temperatura atual
- Velocidade do vento
- Descrição do clima
- Ícone meteorológico
- Previsão semanal em cards

---

## 🧠 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Jest (Testes automatizados)
- JSDoc (Documentação)
- Open-Meteo API (Dados climáticos)

---

## 🚀 Como executar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU-USUARIO/projeto_clima.git
cd projeto_clima

2️⃣ Instalar dependências de teste
npm install
3️⃣ Executar a aplicação

Abra o arquivo:

index.html

Ou use a extensão Live Server no VSCode.

🧪 Executar os testes
npm test

Os testes utilizam mock da API, garantindo rapidez e independência da internet.

📄 Gerar documentação automática

Instalar JSDoc:

npm install -g jsdoc

Gerar documentação:

jsdoc assets/js/api.js

Abrir no navegador:

out/index.html
🔒 Privacidade

Esta aplicação:

❌ Não coleta dados pessoais
❌ Não armazena pesquisas
❌ Não utiliza cookies
✔️ Apenas envia o nome da cidade para a API Open-Meteo

As buscas são processadas em tempo real.

🌐 Fonte dos dados

Dados meteorológicos fornecidos por:

👉 https://open-meteo.com/

Licença: Creative Commons Attribution 4.0

🧪 Cobertura de Testes

Testes automatizados garantem:

Validação de entrada
Tratamento de erros da API
Simulação de falhas de rede
Mudanças inesperadas no JSON
📌 Funcionalidades
Busca de cidade
Tema dinâmico dia/noite
Cards de previsão semanal
Tratamento de erros amigável
Testes automatizados
Documentação automática
👨‍💻 Autor

Projeto desenvolvido com auxílio de IA (ChatGPT) para fins educacionais.