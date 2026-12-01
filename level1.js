const LEVEL_1 = {
    id: 1,
    langKey: "level1",
    themeBg: "linear-gradient(180deg, #e8f5e9 0%, #cfd8dc 75%, #b0bec5 75%, #90a4ae 100%)",
    decorations: [
        { type: "table", x: 18, y: 62, w: 64, h: 16 },
        { type: "shelf", x: 6, y: 16, w: 26, h: 6 },
        { type: "window", x: 38, y: 12, w: 24, h: 28, isWindow: true }
    ],
    objects: [
        {
            id: "pipette",
            icon: "🧪",
            x: 24, y: 53, w: 8, h: 12,
            type: "pickup",
            item: { id: "pipette", icon: "🧪" }
        },
        {
            id: "note",
            icon: "📋",
            x: 10, y: 24, w: 9, h: 13,
            type: "inspect"
        },
        {
            id: "petri_dish",
            icon: "🧫",
            x: 42, y: 54, w: 10, h: 11,
            type: "interactive",
            state: "unstained",
            onClick: function(game, e) {
                const txt = game.t().level1.objects.petri_dish;
                if (this.state === "unstained") {
                    if (game.selectedItem && game.selectedItem.id === "pipette") {
                        this.state = "stained";
                        this.icon = "🔵";
                        game.removeItem("pipette");
                        game.addScore(25, e);
                        game.playSound("drop");
                        game.effects.burst(e.clientX, e.clientY, "#29b6f6");
                        game.showToast(txt.stainedToast);
                        game.renderRoom();
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needReagentToast);
                    }
                } else if (this.state === "stained") {
                    this.state = "collected";
                    this.icon = "⚪";
                    game.addItem({ id: "slide", icon: "🔬" });
                    game.playSound("pickup");
                    game.effects.burst(e.clientX, e.clientY, "#66bb6a");
                    game.showToast(txt.collectedToast);
                    game.renderRoom();
                } else {
                    game.showToast(txt.emptyToast);
                }
            }
        },
        {
            id: "microscope",
            icon: "🔭",
            x: 64, y: 44, w: 12, h: 20,
            type: "interactive",
            hasSlide: false,
            onClick: function(game, e) {
                const txt = game.t().level1.objects.microscope;
                if (!this.hasSlide) {
                    if (game.selectedItem && game.selectedItem.id === "slide") {
                        this.hasSlide = true;
                        game.removeItem("slide");
                        game.addScore(25, e);
                        game.playSound("unlock");
                        game.effects.burst(e.clientX, e.clientY, "#ffb300");
                        game.showToast(txt.installedToast);
                        this.openView(game);
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needSlideToast);
                    }
                } else {
                    this.openView(game);
                }
            },
            openView: function(game) {
                const txt = game.t().level1.objects.microscope;
                game.openModal(txt.modalTitle, `
                    <p style="margin-top:8px; color:#455a64;">${txt.desc}</p>
                    <div style="width:200px; height:200px; margin:12px auto; border-radius:50%; background:radial-gradient(circle, #e3f2fd 60%, #90caf9 100%); border:6px solid #263238; position:relative; overflow:hidden; box-shadow: inset 0 0 20px rgba(0,0,0,0.3);">
                        <span style="position:absolute; top:32px; left:52px; font-size:21px; transform:rotate(25deg);">💊</span>
                        <span style="position:absolute; top:66px; left:120px; font-size:21px; transform:rotate(-40deg);">💊</span>
                        <span style="position:absolute; top:130px; left:62px; font-size:21px; transform:rotate(10deg);">💊</span>
                        <span style="position:absolute; top:110px; left:130px; font-size:21px; transform:rotate(75deg);">💊</span>
                        <span style="position:absolute; top:82px; left:78px; font-size:21px; transform:rotate(-15deg);">💊</span>
                        <span style="position:absolute; top:45px; left:102px; font-size:17px;">🔵</span>
                        <span style="position:absolute; top:142px; left:104px; font-size:17px;">🔵</span>
                    </div>
                    <p style="font-size:13px; color:#2e7d32;">${txt.legend}</p>
                `);
            }
        },
        {
            id: "exit_door",
            icon: "🚪",
            x: 84, y: 24, w: 14, h: 51,
            type: "interactive",
            unlocked: false,
            onClick: function(game, e) {
                if (this.unlocked) {
                    game.winLevel();
                    return;
                }
                const txt = game.t().level1.objects.exit_door;
                const ui = game.t().ui;
                game.openModal(txt.modalTitle, `
                    <p style="margin:8px 0 12px; color:#37474f;">${txt.desc}</p>
                    <input type="text" id="door-code-input" maxlength="4" placeholder="____" 
                        style="width:150px; font-size:28px; text-align:center; letter-spacing:8px; padding:8px; border:2px solid #43a047; border-radius:8px; outline:none; font-weight:bold;">
                    <br>
                    <button id="submit-door-code" style="margin-top:14px; background:#43a047; color:#fff; border:none; padding:10px 24px; border-radius:8px; font-size:16px; font-weight:bold; cursor:pointer;">
                        ${ui.unlockBtn}
                    </button>
                `);
                setTimeout(() => {
                    const btn = document.getElementById("submit-door-code");
                    const input = document.getElementById("door-code-input");
                    if (btn && input) {
                        input.focus();
                        btn.onclick = (ev) => {
                            if (input.value.trim() === "5234") {
                                this.unlocked = true;
                                this.icon = "🔓";
                                game.closeModal();
                                game.addScore(50, ev);
                                game.playSound("win");
                                game.effects.burst(ev.clientX, ev.clientY, "#ffb300");
                                game.renderRoom();
                                game.winLevel();
                            } else {
                                game.playSound("error");
                                game.effects.shake();
                                game.addScore(-5);
                                game.showToast(game.t().ui.wrongCode);
                                input.value = "";
                            }
                        };
                    }
                }, 50);
            }
        }
    ]
};
