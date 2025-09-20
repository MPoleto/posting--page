const form = document.querySelector('form');
const tituloInput = document.querySelector('#post-titulo');
const conteudoInput = document.querySelector('#post-conteudo');
const containerResultado = document.querySelector('#renderizar-container');
const tituloResultado = document.querySelector('#renderizar-titulo');
const conteudoResultado = document.querySelector('#renderizar-conteudo');
const erroResultado = document.querySelector('#renderizar-erro');


form.addEventListener('submit', e => {
  e.preventDefault();
  
  tituloResultado.textContent = '';
  conteudoResultado.textContent = '';
  containerResultado.classList.remove('resultado');

  const titulo = tituloInput.value.trim();
  const conteudo = conteudoInput.value.trim();

  if (titulo.length === 0 || conteudo.length === 0) {
    erroResultado.innerHTML = `Preencha os campos corretamente.\nO título deve ter entre 2 e 60 caracteres.\nO conteúdo deve ter entre 100 e 1000 caracteres.`;

    erroResultado.classList.add('erro__resultado');
    return;

  } else {
    erroResultado.textContent = '';
    erroResultado.classList.remove('erro__resultado');
  }

  const data = {
    title: titulo,
    body: conteudo,
    userId: 1
  }

  salvarPost(data)
    .then(dados => {
      console.log(dados);

      containerResultado.classList.add('resultado');
      tituloResultado.textContent = dados.title;
      conteudoResultado.textContent = dados.body;

      tituloInput.value = '';
      conteudoInput.value = '';
    })
    .catch(error => {
      console.error(error);

      erroResultado.innerHTML = `Ops...\nOcorreu um erro ao enviar as informações.\nTente novamente.`;

      erroResultado.classList.add('erro__resultado');
    });
});

const salvarPost = data => {
  return fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json; charset=UTF-8'
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json());
}