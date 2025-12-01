(async () => {
    const app = new PIXI.Application();
    await app.init({
        width: 800,
        height: 600
    });

    document.body.appendChild(app.canvas);

    const sprite = await PIXI.Assets.load("./assets/WILD.png");
    const texture = PIXI.Sprite.from(sprite);
    texture.width = 100;
    texture.height = 100;

    //project 2
    
    // gsap.to(texture, {
    //     x: 500,
    //     duration: 3,
    //     ease: "power3"
    // });


    app.ticker.add(() => {
        texture.x += 2;
        if (texture.x >= 500) {
            app.ticker.stop();
        }
    });

    app.stage.addChild(texture)
})();