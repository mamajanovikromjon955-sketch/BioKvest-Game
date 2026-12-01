const LEVEL_3 = {
    id: 3,
    langKey: "level3",
    themeBg: "linear-gradient(180deg, #f1f8e9 0%, #dcedc8 75%, #8d6e63 75%, #6d4c41 100%)",
    decorations: [
        { type: "table", x: 18, y: 63, w: 62, h: 16 },
        { type: "shelf", x: 6, y: 16, w: 24, h: 6 },
        { type: "window", x: 38, y: 11, w: 24, h: 26, isWindow: true }
    ],
    objects: [
        {
            id: "watering_can",
            icon: "🚿",
            x: 11, y: 23, w: 9, h: 13,
            type: "pickup",
            item: { id: "watering_can", icon: "🚿" }
        },
        {
            id: "botany_book",
            icon: "📖",
            x: 24, y: 53, w: 10, h: 12,
            type: "inspect"
        },
        {
            id: "sun_shutter",
            icon: "🪟",
            x: 66, y: 18, w: 12, h: 20,
            type: "interactive",
            isOpen: false,
            onClick: function(game, e) {
                const txt = game.t().level3.objects.sun_shutter;
                if (!this.isOpen) {
                    this.isOpen = true;
                    this.icon = "☀️";
                    game.addScore(20, e);
                    game.playSound("unlock");
                    game.effects.burst(e.clientX, e.clientY, "#ffeb3b");
                    game.showToast(txt.openedToast);
                    game.renderRoom();
                } else {
                    game.showToast(txt.alreadyOpenToast);
                }
            }
        },
        {
            id: "wilted_plant",
            icon: "🥀",
            x: 46, y: 46, w: 13, h: 19,
            type: "interactive",
            watered: false,
            bloomed: false,
            onClick: function(game, e) {
                const txt = game.t().level3.objects.wilted_plant;
                const shutter = game.level.objects.find(o => o.id === "sun_shutter");

                if (this.bloomed) {
                    game.showToast(txt.doneToast);
                    return;
                }

                if (!this.watered) {
                    if (game.selectedItem && game.selectedItem.id === "watering_can") {
                        this.watered = true;
                        this.icon = "🌱";
                        game.removeItem("watering_can");
                        game.addScore(25, e);
                        game.playSound("drop");
                        game.effects.burst(e.clientX, e.clientY, "#29b6f6");
                        game.renderRoom();

                        if (shutter && shutter.isOpen) {
                            this.completePhotosynthesis(game, e, txt);
                        } else {
                            game.showToast(txt.wateredToast);
                        }
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needWaterToast);
                    }
                } else {
                    if (shutter && shutter.isOpen) {
                        this.completePhotosynthesis(game, e, txt);
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needSunToast);
                    }
                }
            },
            completePhotosynthesis: function(game, e, txt) {
                this.bloomed = true;
                this.icon = "🌻";
                game.addItem({ id: "chlorophyll_key", icon: "🔑" });
                game.addScore(35, e);
                game.playSound("win");
                game.effects.burst(e.clientX, e.clientY, "#66bb6a");
                game.showToast(txt.bloomedToast);
                game.renderRoom();
            }
        },
        {
            id: "exit_door",
            icon: "🚪",
            x: 84, y: 24, w: 14, h: 51,
            type: "interactive",
            unlocked: false,
            onClick: function(game, e) {
                const txt = game.t().level3.objects.exit_door;
                if (this.unlocked) {
                    game.winLevel();
                    return;
                }
                if (game.selectedItem && game.selectedItem.id === "chlorophyll_key") {
                    this.unlocked = true;
                    this.icon = "🔓";
                    game.removeItem("chlorophyll_key");
                    game.addScore(50, e);
                    game.playSound("win");
                    game.effects.burst(e.clientX, e.clientY, "#ffb300");
                    game.renderRoom();
                    game.winLevel();
                } else {
                    game.playSound("error");
                    game.effects.shake();
                    game.showToast(txt.needKeyToast);
                }
            }
        }
    ]
};
