const LEVEL_4 = {
    id: 4,
    langKey: "level4",
    themeBg: "linear-gradient(180deg, #fce4ec 0%, #eceff1 75%, #cfd8dc 75%, #b0bec5 100%)",
    decorations: [
        { type: "table", x: 16, y: 63, w: 64, h: 16 },
        { type: "shelf", x: 6, y: 15, w: 24, h: 6 },
        { type: "window", x: 38, y: 11, w: 24, h: 26, isWindow: true }
    ],
    objects: [
        {
            id: "stethoscope",
            icon: "🩺",
            x: 22, y: 53, w: 10, h: 12,
            type: "pickup",
            item: { id: "stethoscope", icon: "🩺" }
        },
        {
            id: "anatomy_poster",
            icon: "🫀",
            x: 11, y: 23, w: 10, h: 14,
            type: "inspect"
        },
        {
            id: "patient_dummy",
            icon: "🧍",
            x: 40, y: 42, w: 11, h: 22,
            type: "interactive",
            checked: false,
            onClick: function(game, e) {
                const txt = game.t().level4.objects.patient_dummy;
                if (!this.checked) {
                    if (game.selectedItem && game.selectedItem.id === "stethoscope") {
                        this.checked = true;
                        this.icon = "💓";
                        game.removeItem("stethoscope");
                        game.addItem({ id: "aorta_valve", icon: "⚙️" });
                        game.addScore(30, e);
                        game.playSound("pickup");
                        game.effects.burst(e.clientX, e.clientY, "#ec407a");
                        game.showToast(txt.checkedToast);
                        game.renderRoom();
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needStethoToast);
                    }
                } else {
                    game.showToast(txt.alreadyCheckedToast);
                }
            }
        },
        {
            id: "heart_console",
            icon: "🖥️",
            x: 61, y: 44, w: 15, h: 20,
            type: "interactive",
            hasValve: false,
            solved: false,
            onClick: function(game, e) {
                const txt = game.t().level4.objects.heart_console;
                if (this.solved) {
                    game.showToast(txt.alreadySolvedToast);
                    return;
                }
                if (!this.hasValve) {
                    if (game.selectedItem && game.selectedItem.id === "aorta_valve") {
                        this.hasValve = true;
                        game.removeItem("aorta_valve");
                        game.addScore(25, e);
                        game.playSound("unlock");
                        game.effects.burst(e.clientX, e.clientY, "#ffb300");
                        game.showToast(txt.valveInstalledToast);
                        this.openSimulator(game);
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needValveToast);
                    }
                } else {
                    this.openSimulator(game);
                }
            },
            openSimulator: function(game) {
                const txt = game.t().level4.objects.heart_console;
                let currentStep = 0;

                // Tugmalarni aralashtirilgan tartibda ko'rsatamiz
                const shuffledIndices = [2, 0, 3, 1];

                const renderSim = () => {
                    game.openModal(txt.modalTitle, `
                        <p style="font-size:14px; color:#37474f; margin:8px 0 12px;">${txt.desc}</p>
                        <div style="background:#fce4ec; padding:8px; border-radius:8px; margin-bottom:12px; font-weight:bold; color:#c2185b;">
                            Progress: ${currentStep} / 4
                        </div>
                        <div style="display:flex; flex-direction:column; gap:8px;">
                            ${shuffledIndices.map(idx => {
                                const done = idx < currentStep;
                                return `
                                    <button class="heart-step-btn" data-step="${idx}" ${done ? "disabled" : ""} 
                                        style="padding:10px; border:none; border-radius:8px; font-size:14px; font-weight:bold; cursor:pointer;
                                        background:${done ? "#a5d6a7" : "#ec407a"}; color:${done ? "#1b5e20" : "#fff"};">
                                        ${txt.steps[idx]} ${done ? "✓" : ""}
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    `);

                    setTimeout(() => {
                        document.querySelectorAll(".heart-step-btn").forEach(btn => {
                            btn.onclick = (ev) => {
                                const chosen = Number(btn.dataset.step);
                                if (chosen === currentStep) {
                                    game.playSound("click");
                                    currentStep++;
                                    if (currentStep === 4) {
                                        this.solved = true;
                                        this.icon = "✅";
                                        game.closeModal();
                                        game.addItem({ id: "master_key", icon: "🏆" });
                                        game.addScore(50, ev);
                                        game.playSound("win");
                                        game.effects.burst(ev.clientX, ev.clientY, "#ffb300");
                                        game.showToast(txt.successToast);
                                        game.renderRoom();
                                    } else {
                                        renderSim();
                                    }
                                } else {
                                    game.playSound("error");
                                    game.effects.shake();
                                    game.addScore(-5);
                                    game.showToast(txt.wrongOrderToast);
                                    currentStep = 0;
                                    renderSim();
                                }
                            };
                        });
                    }, 30);
                };

                renderSim();
            }
        },
        {
            id: "exit_door",
            icon: "🚪",
            x: 84, y: 24, w: 14, h: 51,
            type: "interactive",
            unlocked: false,
            onClick: function(game, e) {
                const txt = game.t().level4.objects.exit_door;
                if (this.unlocked) {
                    game.winLevel();
                    return;
                }
                if (game.selectedItem && game.selectedItem.id === "master_key") {
                    this.unlocked = true;
                    this.icon = "🔓";
                    game.removeItem("master_key");
                    game.addScore(100, e);
                    game.playSound("win");
                    game.effects.burst(e.clientX, e.clientY, "#ffd54f");
                    game.renderRoom();
                    game.winLevel();
                } else {
                    game.playSound("error");
                    game.effects.shake();
                    game.showToast(txt.needMasterToast);
                }
            }
        }
    ]
};
