# 🌤️ Aplicativo de Previsão do Tempo

Aplicação web simples que consulta a API **Open-Meteo** para exibir o clima atual e a previsão dos próximos 7 dias de qualquer cidade do mundo.

O projeto foi desenvolvido com **HTML, CSS e JavaScript puro**, com testes automatizados usando **Jest** e documentação automática via **JSDoc**.

---

## 🎯 Objetivo do Projeto

Demonstrar como a **Inteligência Artificial pode auxiliar no desenvolvimento de software**, tornando a programação:

- mais acessível
- mais rápida
- mais segura
- mais organizada

O projeto cobre todo o ciclo de desenvolvimento:

- Frontend
- Backend (JS puro)
- Integração com API externa
- Testes automatizados
- Documentação automática
- Versionamento com Git

---

## 🚀 Funcionalidades

✔ Buscar clima pelo nome da cidade  
✔ Exibir temperatura atual  
✔ Exibir velocidade do vento  
✔ Mostrar descrição do clima  
✔ Mostrar data e hora da consulta  
✔ Ícones climáticos (Weather Icons)  
✔ Fundo dinâmico (dia / noite)  
✔ Previsão para os próximos **7 dias**  
✔ Tratamento de erros amigável  
✔ Testes automatizados com Jest  

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| HTML5 | Estrutura da página |
| CSS3 | Estilização responsiva |
| JavaScript (Vanilla) | Lógica da aplicação |
| Open-Meteo API | Dados meteorológicos |
| Jest | Testes automatizados |
| JSDoc | Documentação automática |

---

## 📦 Estrutura do Projeto
projeto_clima/
│
├── index.html
├── style.css
├── assets/
│ └── js/
│ └── api.js
│
├── tests/
│ └── api.test.js
│
├── package.json
└── README.md

---

## 🌍 Como executar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/projeto_clima.git
cd projeto_clima

2️⃣ Instalar dependências
npm install

3️⃣ Abrir a aplicação

Abra o arquivo:

index.html no navegador.

🧪 Executando os testes
npm test

Todos os testes devem aparecer como:

PASS tests/api.test.js

🧪 Cenários testados com Jest
Testes básicos
Cidade válida retorna dados
Cidade inexistente gera erro
Entrada vazia gera validação
Falha da API gera erro tratado
Casos extremos
Limite de requisições excedido
Conexão lenta ou instável
Mudança inesperada no JSON



📚 Gerando documentação automática (JSDoc)
Instalar o JSDoc
npm install -g jsdoc
Gerar documentação
jsdoc assets/js/api.js
Abrir documentação

Abra no navegador:

out/index.html



🌐 API Utilizada

Open-Meteo (gratuita e sem autenticação)

Geocoding API → busca coordenadas da cidade
Weather API → retorna dados meteorológicos

https://open-meteo.com/



🎨 Biblioteca de Ícones

Weather Icons
https://erikflowers.github.io/weather-icons/



📌 Próximas melhorias (opcional)
Detectar localização automática do usuário
Histórico de pesquisas
Deploy online
PWA (app instalável)



## 👨‍💻 Autor

Desenvolvido por **Josué Barreto Viegas**

Projeto criado com apoio de ferramentas de Inteligência Artificial (ChatGPT) para fins educacionais.



📄 Licença

Este projeto está sob a licença MIT.

