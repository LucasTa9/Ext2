class SelecaoMissoes extends Phaser.Scene {
    constructor() {
        super('SelecaoMissoes');
    }

    create() {
        this.add.text(400, 100, 'SELEÇÃO DE MISSÕES', { fontSize: '32px', fill: '#fff' }).setOrigin(0.5);
        this.add.text(400, 200, 'Fale: "Missão Um", "Missão Dois" ou "Missão Três"', { fontSize: '20px', fill: '#ff0' }).setOrigin(0.5);
        this.add.text(400, 250, 'Ou fale: "Voltar"', { fontSize: '20px', fill: '#aaa' }).setOrigin(0.5);
        
        this.statusTexto = this.add.text(400, 350, '', { fontSize: '20px', fill: '#0f0' }).setOrigin(0.5);

        this.configurarVoz();
        this.criarIndicadorVisual();
        this.configurarTeclado();
    }
    //--------------------------------------------------------------------------------------------------------------------

    criarIndicadorVisual() {
        this.btnFundo = this.add.rectangle(400, 450, 350, 60, 0x4CAF50);
        this.btnTexto = this.add.text(400, 450, 'Aperte ESPAÇO para falar', { 
            fontSize: '22px', fill: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
    }
    //--------------------------------------------------------------------------------------------------------------------

    configurarTeclado() {
        this.teclaEspaco = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.teclaEspaco.on('down', () => {
            this.btnFundo.setFillStyle(0xff0000); 
            this.btnTexto.setText('Ouvindo...');
            this.statusTexto.setText('');
            
            try { this.recognition.start(); } catch(e) {}
        });
    }
    //--------------------------------------------------------------------------------------------------------------------

    configurarVoz() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.lang = 'pt-BR';
        this.recognition.continuous = false;

        this.recognition.onresult = (event) => {
            const index = event.results.length - 1;
            const fala = event.results[index][0].transcript.trim().toLowerCase();
            this.statusTexto.setText('Você disse: ' + fala);

            if (fala.includes('um') || fala.includes('1')) {
                this.irParaCena('Missao1');
            } else if (fala.includes('dois') || fala.includes('2')) {
                // Se já tiver criado o arquivo Missao2.js, pode descomentar a linha abaixo:
                // this.irParaCena('Missao2'); 
                this.statusTexto.setText('Indo para a Missão 2...');
            } else if (fala.includes('três') || fala.includes('tres') || fala.includes('3')) {
                // this.irParaCena('Missao3');
                this.statusTexto.setText('Indo para a Missão 3...');
            } else if (fala.includes('voltar')) {
                this.irParaCena('Menu');
            }
        };

        this.recognition.onend = () => {
            this.btnFundo.setFillStyle(0x4CAF50); // Volta pro verde
            this.btnTexto.setText('Aperte ESPAÇO para falar');
        };
    }

    irParaCena(nomeDaCena) {
        this.recognition.stop();
        this.scene.start(nomeDaCena);
    }
}