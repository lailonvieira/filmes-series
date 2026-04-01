const campoBuscar=document.getElementById("campo-buscar")
const ListaFilmes=document.getElementById("lista-filmes")

const API_key=""

const URL_BASE = "https://api.themoviedb.org/3" ;
const URL_IMAGEM = "https://image.tmdb.org/t/p/w500";


function mostrarResultados(Lista){
    ListaFilmes.innerHTML=""

    Lista.forEach(item => {
        if(!item.poster_path){
            return
        }

        const titulo = item.title || item.name;
        const nota = item.vote_average || "N/A"


        const div = document.createElement("div")
        div.classList.add("filme");

        div.innerHTML = `
        <img src="${URL_IMAGEM + item.poster_path}" alt="${titulo}">
           <div class="info">
            <h3>${titulo

            }</h3>
            <span>⭐ ${nota}</span>
           </div>`
           
           ListaFilmes.appendChild(div)
    });

}
///// buscar filmes e series 

async function buscarTitulos(termoDigitado) {
    try {
        const resposta = await fetch(
            `${URL_BASE}/search/multi?api_key=${API_key}&query=${termoDigitado}&language=pt-BR`
        );
        
        const dados = await resposta.json();
        mostrarResultados(dados.results);
    } catch (erro){
                console.error("Erro ma busca; ", erro)
            }
            
        
}    

////////////////////////
async function buscarpopulares() {
   try {
    const resposta = await fetch(
     `${URL_BASE}/movie/popular?api_key=${API_key}&language=pt-br`
    )


const dados= await resposta.json();
mostrarResultados(dados.results);
} catch (erro) {
    console.error("Erro ao caregar populares:" , erro);
}}


 window.addEventListener("load", () => {
    buscarpopulares();
 });

 /////////////
 campoBuscar.addEventListener("input", () => {
    const termoDigitado = campoBuscar.value.trim();

    if(termoDigitado.length > 2 ){
        buscarTitulos(termoDigitado);

    } else{
        buscarpopulares();
    }
 })