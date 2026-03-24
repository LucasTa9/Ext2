const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#2d2d2d',
    // A primeira cena da lista é a que abre primeiro
    scene: [Menu, SelecaoMissoes, Missao1] //Missao2, Missao3] 
};

const game = new Phaser.Game(config);