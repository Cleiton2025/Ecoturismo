const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("active");
    } else {
        navbar.classList.remove("active");
    }

});


// FORMULÁRIO WHATSAPP

document
.getElementById("whatsappForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nome =
    document.getElementById("nome").value;

    const cidade =
    document.getElementById("cidade").value;

    const atividade =
    document.getElementById("atividade").value;

    const mensagem =
    document.getElementById("mensagem").value;

    const texto = `🌿 NOVO CONTATO PELO SITE

👤 Nome: ${nome}

📍 Cidade: ${cidade}

🥾 Atividade de Interesse: ${atividade}

📝 Mensagem:
${mensagem}
`;

    const numero = "5512988510113";

    const url =
    `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");

});