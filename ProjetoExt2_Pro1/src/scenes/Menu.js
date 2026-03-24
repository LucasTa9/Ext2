class Menu extends Phaser.Scene {
    constructor() {
        super('Menu');
    }

    create() {
        this.add.text(400, 150, 'MENU PRINCIPAL', { fontSize: '40px', fill: '#fff' }).setOrigin(0.5);
        this.add.text(400, 220, 'Fale: "Missões" ou "Sair"', { fontSize: '24px', fill: '#ff0' }).setOrigin(0.5);

        this.statusTexto = this.add.text(400, 300, '', { fontSize: '20px', fill: '#0f0' }).setOrigin(0.5);

        this.configurarVoz();
        this.criarIndicadorVisual();
        this.configurarTeclado(); // <-- Adicionei a leitura do teclado 
    }
    //--------------------------------------------------------------------------------------------------------------------

    criarIndicadorVisual() {
        // Tira o setInteractive() porque não vvou mais clicar com o mouse
        this.btnFundo = this.add.rectangle(400, 450, 350, 60, 0x4CAF50);

        this.btnTexto = this.add.text(400, 450, 'Aperte ESPAÇO para falar', {
            fontSize: '22px',
            fill: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
    }
    //--------------------------------------------------------------------------------------------------------------------

    configurarTeclado() {
        //--------------------------------------------------------------------------------------------------------------------
        // 1. Faz o espaço  do teclado
        //--------------------------------------------------------------------------------------------------------------------
        this.teclaEspaco = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // 2. O que acontece quando a tecla é pressionada para baixo ('down')
        this.teclaEspaco.on('down', () => {
            this.btnFundo.setFillStyle(0xff0000); // Fica Vermelho
            this.btnTexto.setText('Ouvindo...');
            this.statusTexto.setText(''); // Limpa a frase anterior

            try {
                this.recognition.start();
            } catch (e) {
                //--------------------------------------------------------------------------------------------------------------------
                // Se já estiver ouvindo, apenas ignora
                //-------------------------------------------------------------------------------------------------------------------
            }
        });
    }

    //--------------------------------------------------------------------------------------------------------------------

    configurarVoz() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.lang = 'pt-BR';
        this.recognition.continuous = false; // Desliga sozinho para mim apertar  o espaço 

        this.recognition.onresult = (event) => {
            const index = event.results.length - 1;
            const fala = event.results[index][0].transcript.trim().toLowerCase();
            this.statusTexto.setText('Você disse: ' + fala);

            if (fala.includes('missão') || fala.includes('missões')) {
                this.irParaCena('SelecaoMissoes');
            } else if (fala.includes('sair')) {
                this.statusTexto.setText('Jogo Encerrado.');
            }
        };

        // Quando parar de gravar, o indicador volta a ficar verde
        this.recognition.onend = () => {
            this.btnFundo.setFillStyle(0x4CAF50);
            this.btnTexto.setText('Aperte ESPAÇO para falar');
        };
    }

    irParaCena(nomeDaCena) {
        this.recognition.stop();
        this.scene.start(nomeDaCena);
    }
}