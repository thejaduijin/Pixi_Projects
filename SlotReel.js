(async () => {
    const app = new PIXI.Application();
    await app.init({
        width: 800,
        height: 700
    });

    document.body.appendChild(app.canvas);


    const container = new PIXI.Container();
    app.stage.addChild(container);


    // const sprite = await PIXI.Assets.load("./assets/WILD.png");
    // const img = PIXI.Sprite.from(sprite);
    // container.addChild(img);


    for (let i = 0; i < 5; i++) {
        const sprite = await PIXI.Assets.load(`./assets/img${i}.png`);
        const img = PIXI.Sprite.from(sprite);
        img.height = 150;
        img.width = 150;
        img.y = i * 150;
        container.addChild(img);
    }

    app.ticker.add(() => {
        container.children.forEach(child => {
            child.y += 25;

            if (child.y > 650) {
                child.y = 0;
            }
        });
    });

    const graphics = new PIXI.Graphics()
    graphics.rect(0, 0, 150, 150);
    // graphics.fill(0xffffff);
    // container.mask = graphics;
    app.stage.addChild(graphics);

})();