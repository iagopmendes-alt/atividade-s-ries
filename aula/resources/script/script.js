async function carregarSeries () {
    let resposta = await fetch("https://api.tvmaze.com/shows");
    let dados = await resposta.json();

    let caixa = document.getElementById("lista-series");

    dados.forEach((serie) => {
        caixa.innerHTML += `
        <div class="card">
        <img src="${serie.image.medium}" alt="${serie.name}">
        <h2>${serie.name}</h2>
        <p>Lançamento: ${serie.premiered}</p>
        <div class="descricao">${serie.summary}</div>
        </div>`;
    });
}

carregarSeries();