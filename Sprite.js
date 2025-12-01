(async () => {
    const app = new PIXI.Application();
    await app.init({
        width: 800,
        height: 600,
    });

    document.body.appendChild(app.canvas);

    //project 1
    const sprite = await PIXI.Assets.load("./assets/WILD.png");
    const texture = PIXI.Sprite.from(sprite);
    app.stage.addChild(texture);


    //project 3
    texture.x = (app.screen.width / 2);
    texture.y = (app.screen.height / 2);
    texture.anchor.set(0.5);
    texture.eventMode = "static";
    
    texture.on("pointerdown", () => {
        texture.scale.set(2);
        app.ticker.add(() => {
            texture.rotation += 0.1;
        })
    })

})();