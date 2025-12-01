// 7. Create a Draggable Object

(async () => {
    const app = new PIXI.Application();
    await app.init({
        resizeTo: window
    });

    document.body.appendChild(app.canvas);

    const dragObj = new PIXI.Graphics();
    dragObj.rect(0, 0, 150, 150);
    dragObj.fill(0x000fff);

    dragObj.x = app.screen.width / 2;
    dragObj.y = app.screen.height / 2;

    dragObj.pivot.x = dragObj.width / 2;
    dragObj.pivot.y = dragObj.height / 2;


    app.stage.addChild(dragObj);
    dragObj.eventMode = "static";

    let drag = false;

    dragObj.on("pointerdown", (event) => {
        drag = true;
    })

    dragObj.on("pointermove", (event) => {
        if (drag) {
            dragObj.x = event.global.x;
            dragObj.y = event.global.y;
            dragObj.alpha = 0.5;

        }
    })

    dragObj.on("pointerup", () => {
        drag = false;
        dragObj.alpha = 1;

    })

    dragObj.on("pointerupoutside", () => {
        drag = false;
    })

})();


function min(...rest) {
    console.log(Math.min(...rest));
}

min(1, 2, 4, 3);