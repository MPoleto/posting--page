const form = document.querySelector('form');
const tituloInput = document.querySelector('#post-titulo');
const conteudoInput = document.querySelector('#post-conteudo');
const tituloResultado = document.querySelector('#renderizar-titulo');
const conteudoResultado = document.querySelector('#renderizar-conteudo');
const erroResultado = document.querySelector('#renderizar-erro');


form.addEventListener('submit', e => {
  e.preventDefault();

  const titulo = tituloInput.value.trim();
  const conteudo = conteudoInput.value.trim();

  if (titulo.length === 0 || conteudo.length === 0) {
    erroResultado.textContent = "Preencha os campos com um texto válido.";
    return;
  }

  const data = {
    title: titulo,
    body: conteudo,
    userId: 1
  }

  salvarPost(data);

  tituloInput.value = '';
  conteudoInput.value = '';
});

const salvarPost = data => {
  return fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(dados => {
      console.log(dados);
      tituloResultado.textContent = dados.title;
      conteudoResultado.textContent = dados.body;
    })
    .catch(error => {
      console.error(error);
    })
}