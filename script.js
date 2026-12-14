let nome = document.querySelector(".nome");
let personagem = document.querySelector(".personagem");

function escolherPersonagem(nomePersonagem, caminhoImagem, cor) {
    nome.innerHTML = nomePersonagem;
    personagem.src = caminhoImagem;
    nome.style.color = cor;
}

function escolherPersonagemjason() {
    escolherPersonagem("jason", "img/jason.png", "#ffffff"); // troque pela cor desejada
}

async function lerFoto(Foto) {
    if (!Foto.files || !Foto.files[0]) return;

    try {
        let desenho = await puter.ai.txt2img(
            "Transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. Fundo totalmente transparente: sem cenario, sem chão e sem sombra.",
            {
                model: "gpt-image-2.5-flare",
                provider: "openai",
                input_image: Foto.files[0],
                quality: "medium"
            }
        );

        escolherPersonagem("Você", desenho.src, "#3cd5ff");
    } catch (erro) {
        console.error("Erro ao gerar personagem:", erro);
    }
}


    




