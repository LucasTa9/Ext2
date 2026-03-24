class Missao1 extends Phaser.Scene {
    constructor() {
        super('Missao1');
    }
//--------------------------------------------------------------------------------------------------------------------

    create() {
        this.add.text(400, 150, 'JOGANDO MISSÃO 1', { fontSize: '40px', fill: '#ff0000' }).setOrigin(0.5);
        this.add.text(400, 250, 'Fale "Voltar" para sair da missão', { fontSize: '24px', fill: '#fff' }).setOrigin(0.5);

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

            if (fala.includes('voltar')) {
                this.irParaCena('SelecaoMissoes');
            }
        };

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