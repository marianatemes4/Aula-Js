const form = document.querySelector('#post-form');
const inputTitle = document.querySelector('#input-title');
const inputConteudo = document.querySelector('#input-conteudo');
const responsePostagem = document.getElementById('response-post');
const btnGet = document.getElementById('btn-get');
const postList = document.getElementById('post-list');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

form.addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const novaPostagem = {
        title: inputTitle.value,
        body: inputConteudo.value,
        userId: 1
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novaPostagem)
        });

        const retornoAPI = await response.json();
        responsePostagem.textContent = JSON.stringify(retornoAPI, null, 2);
        form.reset();
    } catch (error) {
        console.error('Erro ao postar:', error);
    }
});

btnGet.addEventListener('click', async function() {
    try {
        postList.innerHTML = 'Carregando...';

        const response = await fetch(API_URL + '?_limit=5');
        const posts = await response.json();
        
        postList.innerHTML = '';

        posts.forEach(post => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${post.title}</strong><p>${post.body}</p>`;
            postList.appendChild(li);
        });

    } catch (error) {
        console.error('Erro ao buscar posts:', error);
        postList.innerHTML = 'Erro ao carregar posts.';
    }
});