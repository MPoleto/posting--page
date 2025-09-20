# Postagem de blog

> Projeto que simula a criação de um post, semelhante às redes sociais, onde tem um título e um texto a ser postado. Além disso, faz comunicação com uma API aberta.

*Além de atender aos requisitos, foi dado atenção à acessibilidade e responsividade da página.*

## Requisitos do projeto
- Criar uma página web que contenha um input para título e outro para escrever um conteúdo. Obs: Obrigatório usar JavaScript.

HTML:
- [x] Entrada de dados (input)  
  - form
  - 2 inputs de texto
  - botão para requisição post
- [x] Saída de dados (output) - identificar com `id`
  - tag de título para receber o título
  - tag de parágrafo para receber o conteúdo

JS:
- [x] Seletores  
  - Para aplicar evento de submit  
  - Para retirar título e conteúdo que quer enviar no post  
  - Para renderizar o retorno do post, titulo e conteúdo
- [x] Ao criar um post, deve-se montar um objeto. A estrutura do objeto que será enviado na chamada de API post é a seguinte:
  ```
  const data = {
    title: titulo.value,
    body: conteudo.value, 
    userId: 1
  }
  ```  
- Para o fetch, ficar atento às configurações:
  ```
  url: https://jsonplaceholder.typicode.com/posts
  method: "POST"
  body: JSON.stringify(data)
  headers: {"Content-type": "application/json; charset=UTF-8"}
  ```

CSS:
- [x] Não é necessário nada elaborado. Mas, o mínimo é sempre bom (padding, margin, fonte diferente).  
