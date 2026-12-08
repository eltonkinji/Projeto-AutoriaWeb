// aq uma explicacao rapidoa
// arrays armazenando o valor dos livros
// se for adicionar algum, procure a capa na internet e cole na pasta img USEM SEMPRE JPG pra evitar a imagem ficar cagada
// lembrem de mudar o array quando adicionarem livros



const livros = [
];

class Livro {
    constructor (id,nome,autor,preco,categoria,imagem){
        this.id=id
        this.nome=nome
        this.autor=autor
        this.preco=preco
        this.categoria=categoria
        this.imagem=imagem
    }


    comoDetalhe(){
        return `
            <div class="detail-photo">
                <img src="${this.imagem}"/>
            </div>
            <div class="detail-info">
                <h1>${this.nome}</h1>
                <ul class="detail-list">
                    <li>Autor: ${this.autor}</li>
                    <li>Preço: ${this.preco}</li>
                    <li>Genero: ${this.categoria}</li>
                </ul>
            </div>
            `
    }
}
window.addEventListener ("load", function(e){
    const l1 = new Livro( 1,
         "A Hipótese do Amor",
         "Ali Hazelwood",
         39.90,
         "romance",
         "img/livro1.jpg");

    const l2 = new Livro( 2,
         "O Hobbit",
         "J.R.R. Tolkien",
         44.90,
        "fantasia",
        "img/livro2.jpg")
    
    const l3 = new Livro( 3,
         "A Paciente Silenciosa",
         "Alex Michaelides",
         34.90,
         "suspense",
         "img/livro3.jpg")
    
    const l4 = new Livro( 4,
         "É Assim que Acaba",
         "Colleen Hoover",
         42.90,
         "romance",
         "img/livro4.jpg")
    
    const l5 = new Livro(  5,
         "1984",
        "George Orwell",
         36.90,
         "ficcao",
         "img/livro5.jpg")
        
    const l6 = new Livro( 6,
         "Harry Potter e a Pedra Filosofal",
         "J.K. Rowling",
         49.90,
         "fantasia",
         "img/livro6.jpg")
    livros.push(l1,l2,l3,l4,l5,l6)
})
