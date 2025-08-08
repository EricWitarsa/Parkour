scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(false)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -160
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile6`, function (sprite, location) {
    Tutorial05 += 1
    if (Tutorial05 == 1) {
        game.splash("Use o slime para pular", "mais longe!!")
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setPosition(0, 0)
    Nivel += 1
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -160
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile7`, function (sprite, location) {
    Tutorial06 += 1
    if (Tutorial06 == 1) {
        game.splash("Voce esta mandando bem!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile4`, function (sprite, location) {
    Tutorial03 += 1
    if (Tutorial03 == 1) {
        game.splash("Tente chegar ate o bau!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile12`, function (sprite, location) {
    Tutorial09 += 1
    if (Tutorial09 == 1) {
        game.splash("Cuidado com o chao falso", "voce atravessa ele!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile9`, function (sprite, location) {
    Tutorial07 += 1
    if (Tutorial07 == 1) {
        game.splash("Cuidado com a lava!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile3`, function (sprite, location) {
    Tutorial02 += 1
    if (Tutorial02 == 1) {
        game.splash("Pule por cima dos buracos!", "Cuidado para nao cair!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`Slime`, function (sprite, location) {
    Pulo2 = mySprite.vy
    Pulo2 = Pulo2 * -1.001
    Pulo += Pulo2
    mySprite.vy = Pulo
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    Nivel += 1
    mySprite.setPosition(15, 0)
    effects.confetti.startScreenEffect(1000)
})
// Torre do tutorial
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile2`, function (sprite, location) {
    Tutorial01 += 1
    if (Tutorial01 == 1) {
        game.splash("Use setas para se mover")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile5`, function (sprite, location) {
    Tutorial04 += 1
    if (Tutorial04 == 1) {
        game.splash("Termine todos os niveis!!", "E derrote o boss!!")
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile10`, function (sprite, location) {
    Tutorial08 += 1
    if (Tutorial08 == 1) {
        game.splash("Voce realmente e bom ", "nisso!!")
    }
})
let Pulo2 = 0
let mySprite: Sprite = null
let Pulo = 0
let Tutorial01 = 0
let Tutorial02 = 0
let Tutorial03 = 0
let Tutorial04 = 0
let Tutorial05 = 0
let Tutorial06 = 0
let Tutorial07 = 0
let Tutorial08 = 0
let Tutorial09 = 0
Tutorial09 = 0
Tutorial08 = 0
Tutorial07 = 0
Tutorial06 = 0
Tutorial05 = 0
Tutorial04 = 0
Tutorial03 = 0
Tutorial02 = 0
Tutorial01 = 0
let Controlenivel = 0
let Nivel = 0
Pulo = 0
scene.setBackgroundColor(9)
mySprite = sprites.create(assets.image`macaco`, SpriteKind.Player)
controller.moveSprite(mySprite, 100, 0)
mySprite.setStayInScreen(true)
scene.cameraFollowSprite(mySprite)
mySprite.setPosition(15, 0)
game.onUpdate(function () {
    mySprite.ay = 350
})
// Mapas
forever(function () {
    if (Nivel == 0) {
        tiles.setCurrentTilemap(tilemap`level-Tutorial`)
    } else if (Nivel == 1) {
        tiles.setCurrentTilemap(tilemap`level-01`)
    } else if (Nivel == 2) {
        tiles.setCurrentTilemap(tilemap`level-02`)
    } else if (Nivel == 3) {
        tiles.setCurrentTilemap(tilemap`level-03`)
    } else if (Nivel == 4) {
        tiles.setCurrentTilemap(tilemap`level-04`)
    }
})
