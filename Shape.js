(async () => {
    const app = new PIXI.Application();
    await app.init({
        width: 800,
        height: 600
    })

    document.body.appendChild(app.canvas);

    //project 5
    const rect = new PIXI.Graphics();
    rect.rect(100, 100, 200, 150);
    rect.fill(0xffffff);
    app.stage.addChild(rect);

    const gola = new PIXI.Graphics();
    gola.circle(500, 100, 75);
    gola.fill(0xffffff);
    app.stage.addChild(gola);


    const line = new PIXI.Graphics();
    line.lineTo(10, 100);
    line.lineTo(100, 100);

    line.fill(0xffffff);
    app.stage.addChild(line);


})();