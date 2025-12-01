(async () => {
    const app = new PIXI.Application();
    await app.init({
        resizeTo: window
    });

    document.body.appendChild(app.canvas);

    //project 4
    const sprite = await PIXI.Assets.load("./assets/WILD.png");
    const texture = PIXI.Sprite.from(sprite);
    app.stage.addChild(texture);

    texture.x = (app.screen.width / 2);
    texture.y = (app.screen.height / 2);
    texture.anchor.set(0.5);

    function onResize() {
        texture.x = (app.screen.width / 2);
        texture.y = (app.screen.height / 2);
        texture.anchor.set(0.5);
    }

    onResize();
    window.addEventListener("resize", onResize);


})();