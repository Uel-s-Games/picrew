const categorias = [
    "fundo", "pele", "olhos", "nariz", "boca",
    "sobrancelha", "cabelo", "roupa", "acessorios", "pintas"
  ];
  
  const mapeamentoArquivos = {
    "acessorios": ["acssorio1.png", "acssorio2.png", "acssorio3.png", "acssorio4.png"],
    "pintas": ["brincos.png", "pinta.png", "pintas.png", "sardas.png"]
  };
  
  const opcoesDiv = document.getElementById("opcoes");
  let categoriaAtual = 0;
  
  function obterNomeArquivo(categoria, index) {
    if (mapeamentoArquivos[categoria]) {
      return mapeamentoArquivos[categoria][index - 1];
    }
    return `${categoria}${index}.png`;
  }
  
  function carregarOpcoes() {
    const categoria = categorias[categoriaAtual];
    const tituloContainer = document.createElement("div");
    tituloContainer.innerHTML = `<h2>${categoria.toUpperCase()}</h2>`;
  
    const opcoesContainer = document.createElement("div");
    opcoesContainer.classList.add("opcoes-container");
  
    const botoesContainer = document.createElement("div");
    botoesContainer.classList.add("botoes-container");
  
    for (let i = 1; i <= 4; i++) {
      const opcaoDiv = document.createElement("div");
      opcaoDiv.classList.add("opcao");
  
      const img = document.createElement("img");
      const nomeArquivo = obterNomeArquivo(categoria, i);
      img.src = `assets/${categoria}/${nomeArquivo}`;
      img.alt = `${categoria} ${i}`;
  
      img.onerror = () => {
        opcaoDiv.style.display = 'none';
      };
  
      opcaoDiv.onclick = () => {
        document.getElementById(categoria).src = img.src;
      };
  
      opcaoDiv.appendChild(img);
      opcoesContainer.appendChild(opcaoDiv);
    }
  
    if (categoriaAtual > 0) {
      const anteriorBtn = document.createElement("button");
      anteriorBtn.textContent = "⬅ Anterior";
      anteriorBtn.onclick = () => {
        categoriaAtual--;
        carregarOpcoes();
      };
      botoesContainer.appendChild(anteriorBtn);
    }
  
    const proximoBtn = document.createElement("button");
    proximoBtn.textContent = categoriaAtual < categorias.length - 1 ? "Próximo ➡" : "🎉 Finalizar";
    proximoBtn.onclick = () => {
      if (categoriaAtual < categorias.length - 1) {
        categoriaAtual++;
        carregarOpcoes();
      }
    };
    botoesContainer.appendChild(proximoBtn);
  
    opcoesDiv.innerHTML = "";
    opcoesDiv.appendChild(tituloContainer);
    opcoesDiv.appendChild(opcoesContainer);
    opcoesDiv.appendChild(botoesContainer);
  }
  
  
  document.getElementById("baixar").addEventListener("click", async () => {
    const avatar = document.getElementById("avatar");
  
    
    const imagens = avatar.querySelectorAll("img");
    await Promise.all(
      Array.from(imagens).map(
        img =>
          new Promise(resolve => {
            if (img.complete) resolve();
            else img.onload = img.onerror = resolve;
          })
      )
    );
  
    html2canvas(avatar, {
      useCORS: true,
      allowTaint: true,
      scale: 3,
      backgroundColor: null,
    }).then(canvas => {
      const link = document.createElement("a");
      link.download = "meu_avatar.png";
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }).catch(err => {
      alert("⚠️ Erro ao gerar imagem. Abra o site com Live Server ou localhost.");
      console.error(err);
    });
  });
  
  carregarOpcoes();
  