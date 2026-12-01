const LEVEL_5 = {
    id: 5,
    langKey: "level5",
    themeBg: "linear-gradient(180deg, #e8f5e9 0%, #c8e6c9 72%, #795548 72%, #5d4037 100%)",
    decorations: [
        { type: "table", x: 16, y: 63, w: 64, h: 16 },
        { type: "shelf", x: 6, y: 15, w: 24, h: 6 },
        { type: "window", x: 38, y: 11, w: 24, h: 26, isWindow: true }
    ],
    objects: [
        {
            id: "magnifying_glass",
            icon: "🔍",
            x: 11, y: 23, w: 9, h: 13,
            type: "pickup",
            item: { id: "magnifying_glass", icon: "🔍" }
        },
        {
            id: "ecology_poster",
            icon: "🌍",
            x: 22, y: 53, w: 10, h: 12,
            type: "inspect"
        },
        {
            id: "soil_sample",
            icon: "🍂",
            x: 40, y: 52, w: 11, h: 12,
            type: "interactive",
            examined: false,
            onClick: function(game, e) {
                const txt = game.t().level5.objects.soil_sample;
                if (!this.examined) {
                    if (game.selectedItem && game.selectedItem.id === "magnifying_glass") {
                        this.examined = true;
                        this.icon = "🍄";
                        game.removeItem("magnifying_glass");
                        game.addItem({ id: "decomposer_chip", icon: "🦠" });
                        game.addScore(30, e);
                        game.playSound("pickup");
                        game.effects.burst(e.clientX, e.clientY, "#8d6e63");
                        game.showToast(txt.examinedToast);
                        game.renderRoom();
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needLensToast);
                    }
                } else {
                    game.showToast(txt.alreadyExaminedToast);
                }
            }
        },
        {
            id: "ecosystem_console",
            icon: "🖥️",
            x: 61, y: 44, w: 15, h: 20,
            type: "interactive",
            hasChip: false,
            solved: false,
            onClick: function(game, e) {
                const txt = game.t().level5.objects.ecosystem_console;
                if (this.solved) {
                    game.showToast(txt.alreadySolvedToast);
                    return;
                }
                if (!this.hasChip) {
                    if (game.selectedItem && game.selectedItem.id === "decomposer_chip") {
                        this.hasChip = true;
                        game.removeItem("decomposer_chip");
                        game.addScore(25, e);
                        game.playSound("unlock");
                        game.effects.burst(e.clientX, e.clientY, "#ffb300");
                        game.showToast(txt.chipInstalledToast);
                        this.openChainPuzzle(game);
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needChipToast);
                    }
                } else {
                    this.openChainPuzzle(game);
                }
            },
            openChainPuzzle: function(game) {
                const txt = game.t().level5.objects.ecosystem_console;
                let step = 0;
                const shuffled = [3, 1, 4, 0, 2];

                const renderPuzzle = () => {
                    game.openModal(txt.modalTitle, `
                        <p style="font-size:14px; color:#37474f; margin:8px 0 12px;">${txt.desc}</p>
                        <div style="background:#e8f5e9; padding:8px; border-radius:8px; margin-bottom:12px; font-weight:bold; color:#2e7d32;">
                            ${step} / 5
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            ${shuffled.map(idx => {
                                const done = idx < step;
                                return `
                                    <button class="eco-step-btn" data-step="${idx}" ${done ? "disabled" : ""}
                                        style="padding:9px; border:none; border-radius:8px; font-size:14px; font-weight:bold; cursor:pointer;
                                        background:${done ? "#a5d6a7" : "#43a047"}; color:${done ? "#1b5e20" : "#fff"};">
                                        ${txt.steps[idx]} ${done ? "✓" : ""}
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    `);

                    setTimeout(() => {
                        document.querySelectorAll(".eco-step-btn").forEach(btn => {
                            btn.onclick = (ev) => {
                                const chosen = Number(btn.dataset.step);
                                if (chosen === step) {
                                    game.playSound("click");
                                    step++;
                                    if (step === 5) {
                                        this.solved = true;
                                        this.icon = "✅";
                                        game.closeModal();
                                        game.addItem({ id: "academy_diploma", icon: "🏅" });
                                        game.addScore(60, ev);
                                        game.playSound("win");
                                        game.effects.burst(ev.clientX, ev.clientY, "#ffb300");
                                        game.showToast(txt.successToast);
                                        game.renderRoom();
                                    } else {
                                        renderPuzzle();
                                    }
                                } else {
                                    game.playSound("error");
                                    game.effects.shake();
                                    game.addScore(-5);
                                    game.showToast(txt.wrongOrderToast);
                                    step = 0;
                                    renderPuzzle();
                                }
                            };
                        });
                    }, 30);
                };

                renderPuzzle();
            }
        },
        {
            id: "exit_door",
            icon: "🚪",
            x: 84, y: 24, w: 14, h: 51,
            type: "interactive",
            unlocked: false,
            onClick: function(game, e) {
                const txt = game.t().level5.objects.exit_door;
                if (this.unlocked) {
                    game.winLevel();
                    return;
                }
                if (game.selectedItem && game.selectedItem.id === "academy_diploma") {
                    this.unlocked = true;
                    this.icon = "🔓";
                    game.removeItem("academy_diploma");
                    game.addScore(100, e);
                    game.playSound("win");
                    game.effects.burst(e.clientX, e.clientY, "#ffd54f");
                    game.renderRoom();
                    game.winLevel();
                } else {
                    game.playSound("error");
                    game.effects.shake();
                    game.showToast(txt.needMedalToast);
                }
            }
        }
    ]
};
