// 9. Create a Custom Hit Area

(async () => {
    const app = new PIXI.Application();
    await app.init({
        width: 800,
        height: 600,
    });

    document.body.appendChild(app.canvas);

    const sprite = await PIXI.Assets.load("./assets/WILD.png");
    const texture = PIXI.Sprite.from(sprite);
    app.stage.addChild(texture);

    texture.eventMode = "static";
    texture.cursor = "pointer";

    // const rect = new PIXI.Graphics();
    // rect.rect(0, 0, 120, 120);
    // rect.fill(0xffffff);

    // rect.x = texture.width / 2;
    // rect.y = texture.height / 2;

    // rect.pivot.x = rect.width / 2;
    // rect.pivot.y = rect.height / 2;

    // texture.hitArea = rect;

    // app.stage.addChild(rect);
    // sprite.hitArea = new PIXI.Rectangle(0, 0, texture.width / 2, texture.height / 2).fill(0xffffff);


      texture.hitArea = new PIXI.Circle(texture.width / 2, texture.height / 2, 50);

})();