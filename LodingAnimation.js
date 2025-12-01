(async () => {
    const app = new PIXI.Application();
    await app.init({
        resizeTo: window
    });

    document.body.appendChild(app.canvas);
    
    //Project 6
    const loadingBar = new PIXI.Graphics();
    loadingBar.rect(0, 0, 220, 35);
    loadingBar.fill(0xffffff);

    loadingBar.x = app.screen.width / 2;
    loadingBar.y = app.screen.height / 2;

    loadingBar.pivot.x = loadingBar.width / 2;
    loadingBar.pivot.y = loadingBar.height / 2;
    app.stage.addChild(loadingBar);


    const mask = new PIXI.Graphics();

    mask.rect(0, 0, 220, 35);
    mask.fill(0x000000);
    mask.x = app.screen.width / 2;
    mask.y = app.screen.height / 2;
    mask.pivot.x = loadingBar.width / 2;
    mask.pivot.y = loadingBar.height / 2;
    // mask.mask(loadingBar);

    app.stage.addChild(mask);

    app.ticker.add(() => {
        mask.x += 0.5;
        if (mask.x >= 800) {
            app.ticker.stop();
        }
    });





})();