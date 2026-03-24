 // Array que guarda os itens do pedido (carrinho)
    let carrinho = [];

    // Função responsável por fazer o sistema "falar"
    function falar(texto){
      // Cria um objeto de fala com o texto recebido
      const msg = new SpeechSynthesisUtterance(texto);

      // Define o idioma para português
      msg.lang = "pt-BR";

      // Executa a fala
      speechSynthesis.speak(msg);
    }

    // Função principal chamada ao clicar no botão
    function iniciarVoz(){

      // Cria o reconhecimento de voz (microfone)
      const recognition = new webkitSpeechRecognition();

      // Define o idioma
      recognition.lang = "pt-BR";

      // Cria a mensagem inicial que o sistema vai falar
      const msg = new SpeechSynthesisUtterance(
        "Olá! Diga seu pedido. Você pode pedir café, bolo ou pão de queijo."
      );

      msg.lang = "pt-BR";

      // Faz o sistema falar a mensagem
      speechSynthesis.speak(msg);

      // Quando o sistema terminar de falar...
      msg.onend = function(){

        // ...aí sim começa a escutar o usuário
        recognition.start();
      };

      // Quando o usuário falar algo
      recognition.onresult = function(event){

        // Pega o texto reconhecido e coloca em minúsculo
        let texto = event.results[0][0].transcript.toLowerCase();

        // Mostra na tela o que o usuário disse
        document.getElementById("resultado").innerText =
          "Você disse: " + texto;

        // Verifica se o usuário pediu café
        if(texto.includes("cafe") || texto.includes("café")){
          carrinho.push("Café"); // adiciona ao carrinho
          falar("Café adicionado ao pedido"); // resposta por voz
        }

        // Verifica se pediu bolo
        if(texto.includes("bolo")){
          carrinho.push("Bolo");
          falar("Bolo adicionado ao pedido");
        }

        // Verifica se pediu pão de queijo
        if(texto.includes("pão") || texto.includes("pao")){
          carrinho.push("Pão de queijo");
          falar("Pão de queijo adicionado ao pedido");
        }

        // Se tiver itens no carrinho, mostra na tela
        if(carrinho.length > 0){
          document.getElementById("resultado").innerText +=
            "\nPedido: " + carrinho.join(", ");
        }
      };

      // Caso aconteça erro no reconhecimento de voz
      recognition.onerror = function(){
        falar("Desculpe, não consegui entender. Tente novamente.");
      };
    }