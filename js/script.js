
const livros = [];

class Livro {
    constructor(id, nome, autor, preco, categoria, imagem, descricao) {
        this.id = id;
        this.nome = nome;
        this.autor = autor;
        this.preco = preco;
        this.categoria = categoria;
        this.imagem = imagem;
        this.descricao = descricao;
    }

    comoCard() {
        return `
            <div class="card">
                <img src="${this.imagem}" alt="${this.nome}">
                <h3>${this.nome}</h3>
                <p>R$ ${this.preco.toFixed(2)}</p>
                <a href="detalhe.html?id=${this.id}">Ver detalhes</a>
            </div>`;
    }

    comoDetalhe() {
        return `
            <img src="${this.imagem}" alt="${this.nome}">
            <div class="detalhe-info">
                <h2>${this.nome}</h2>
                <p><strong>Autor:</strong> ${this.autor}</p>
                <p><strong>Preço:</strong> R$ ${this.preco.toFixed(2)}</p>
                <p><strong>Gênero:</strong> ${this.categoria}</p>
                <p>${this.descricao}</p>

                <button onclick="alert('Livro adicionado ao carrinho!')">
                    Adicionar ao carrinho
                </button>
            </div>`;
            
    }
}

livros.push(
    new Livro(1, "A Hipótese do Amor", "Ali Hazelwood", 39.90, "romance", "img/livro1.jpg", "Uma história de romance que começa com uma situação inesperada."),
    new Livro(2, "O Hobbit", "J.R.R. Tolkien", 44.90, "fantasia", "img/livro2.jpg", "Uma aventura fantástica por terras desconhecidas."),
    new Livro(3, "A Paciente Silenciosa", "Alex Michaelides", 34.90, "suspense", "img/livro3.jpg", "Um mistério envolvente que esconde muitos segredos."),
    new Livro(4, "É Assim que Acaba", "Colleen Hoover", 42.90, "romance", "img/livro4.jpg", "Uma história sobre relacionamentos e escolhas difíceis."),
    new Livro(5, "1984", "George Orwell", 36.90, "ficção", "img/livro5.jpg", "Uma obra sobre sociedade, poder e vigilância."),
    new Livro(6, "Harry Potter e a Pedra Filosofal", "J.K. Rowling", 49.90, "fantasia", "img/livro6.jpg", "O início de uma aventura no mundo da magia.")
);

function exibirLivros(lista, elemento) {
    elemento.innerHTML = "";
    lista.forEach(livro => {
        elemento.innerHTML += livro.comoCard();
    });
}

const destaques = document.getElementById("destaques");
if (destaques) {
    exibirLivros(livros.slice(0, 3), destaques);
}

const catalogo = document.getElementById("lista-livros");

if (catalogo) {
    const pesquisa = document.getElementById("pesquisa");
    const categoria = document.getElementById("categoria");

    function filtrarLivros() {
        const nome = pesquisa.value.toLowerCase();
        const tipo = categoria.value;

        const resultado = livros.filter(livro =>
            livro.nome.toLowerCase().includes(nome) &&
            (tipo === "todos" || livro.categoria === tipo)
        );

        exibirLivros(resultado, catalogo);
    }

    pesquisa.addEventListener("input", filtrarLivros);
    categoria.addEventListener("change", filtrarLivros);

    filtrarLivros();
}

const detalhes = document.getElementById("livro-detalhes");

if (detalhes) {
    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("id"));
    const livro = livros.find(item => item.id === id);

    if (livro) {
        detalhes.innerHTML = livro.comoDetalhe();
    } else {
        detalhes.innerHTML = "<p>Livro não encontrado.</p>";
    }
}

