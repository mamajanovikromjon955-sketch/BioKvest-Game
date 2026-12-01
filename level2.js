const LEVEL_2 = {
    id: 2,
    langKey: "level2",
    themeBg: "linear-gradient(180deg, #e0f7fa 0%, #cfd8dc 75%, #b0bec5 75%, #90a4ae 100%)",
    decorations: [
        { type: "table", x: 16, y: 63, w: 66, h: 16 },
        { type: "shelf", x: 6, y: 15, w: 28, h: 6 },
        { type: "window", x: 38, y: 11, w: 24, h: 26, isWindow: true }
    ],
    objects: [
        {
            id: "uv_lamp",
            icon: "🔦",
            x: 10, y: 23, w: 9, h: 13,
            type: "pickup",
            item: { id: "uv_lamp", icon: "🔦" }
        },
        {
            id: "wall_stain",
            icon: "🧱",
            x: 22, y: 24, w: 12, h: 16,
            type: "interactive",
            revealed: false,
            onClick: function(game, e) {
                const txt = game.t().level2.objects.wall_stain;
                if (!this.revealed) {
                    if (game.selectedItem && game.selectedItem.id === "uv_lamp") {
                        this.revealed = true;
                        this.icon = "🧬";
                        game.addScore(25, e);
                        game.playSound("unlock");
                        game.effects.burst(e.clientX, e.clientY, "#7c4dff");
                        game.showToast(txt.revealedToast);
                        game.renderRoom();
                        this.showSequence(game);
                    } else {
                        game.playSound("error");
                        game.effects.shake();
                        game.showToast(txt.needUvToast);
                    }
                } else {
                    this.showSequence(game);
                }
            },
            showSequence: function(game) {
                const txt = game.t().level2.objects.wall_stain;
                game.openModal(txt.modalTitle, `
                    <div style="background:#1a237e; color:#00e5ff; padding:16px; border-radius:10px; margin-top:10px; box-shadow: inset 0 0 18px rgba(0,229,255,0.4);">
                        <p style="font-size:13px; color:#b3e5fc; margin-bottom:8px;">${txt.uvHint}</p>
                        <div style="font-size:24px; font-weight:bold; letter-spacing:6px; font-family:monospace;">
                            3' - T A C G T A - 5'
                        </div>
                        <p style="font-size:12px; color:#80deea; margin-top:10px;">${txt.ruleNote}</p>
                    </div>
                `);
            }
        },
        {
            id: "dna_machine",
            icon: "🖥️",
            x: 42, y: 45, w: 15, h: 19,
            type: "interactive",
            solved: false,
            onClick: function(game, e) {
                const txt = game.t().level2.objects.dna_machine;
                if (this.solved) {
                    game.showToast(txt.alreadySolvedToast);
                    return;
                }
                const target = ["A", "T", "G", "C", "A", "T"];
                let userSeq = [];

                const renderSynth = () => {
                    const displayStr = target.map((_, idx) => userSeq[idx] || "_").join(" ");
                    game.openModal(txt.modalTitle, `
                        <p style="font-size:14px; color:#37474f; margin-top:6px;">${txt.desc}</p>
                        <div style="background:#eceff1; padding:10px; border-radius:8px; margin:10px 0; font-family:monospace; font-size:18px; font-weight:bold;">
                            <div style="color:#546e7a;">3' - T A C G T A - 5'</div>
                            <div style="color:#2e7d32; margin-top:6px; font-size:22px;">5' - ${displayStr} - 3'</div>
                        </div>
                        <div style="display:flex; justify-content:center; gap:10px; margin:12px 0;">
                            ${["A", "T", "G", "C"].map(base => `
                                <button class="dna-base-btn" data-base="${base}" style="width:48px; height:48px; font-size:20px; font-weight:bold; border:none; border-radius:10px; background:#43a047; color:#fff; cursor:pointer; box-shadow:0 3px 6px rgba(0,0,0,0.2);">
                                    ${base}
                                </button>
                            `).join("")}
                        </div>
                        <button id="dna-clear-btn" style="background:#ef5350; color:#fff; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:13px;">
                            ${txt.clearBtn}
                        </button>
                    `);

                    setTimeout(() => {
                        document.querySelectorAll(".dna-base-btn").forEach(btn => {
                            btn.onclick = (ev) => {
                                game.playSound("click");
                                userSeq.push(btn.dataset.base);
                                if (userSeq.length === target.length) {
                                    if (userSeq.join("") === target.join("")) {
                                        this.solved = true;
                                        this.icon = "✅";
                                        game.closeModal();
                                        game.addItem({ id: "keycard", icon: "💳" });
                                        game.addScore(40, ev);
                                        game.playSound("win");
                                        game.effects.burst(ev.clientX, ev.clientY, "#00e676");
                                        game.showToast(txt.successToast);
                                        game.renderRoom();
                                    } else {
                                        game.playSound("error");
                                        game.effects.shake();
                                        game.addScore(-5);
                                        game.showToast(txt.wrongSeqToast);
                                        userSeq = [];
                                        renderSynth();
                                    }
                                } else {
                                    renderSynth();
                                }
                            };
                        });
                        const clearBtn = document.getElementById("dna-clear-btn");
                        if (clearBtn) {
                            clearBtn.onclick = () => {
                                game.playSound("click");
                                userSeq = [];
                                renderSynth();
                            };
                        }
                    }, 30);
                };

                renderSynth();
            }
        },
        {
            id: "genetic_chart",
            icon: "📊",
            x: 66, y: 22, w: 10, h: 14,
            type: "inspect"
        },
        {
            id: "exit_door",
            icon: "🚪",
            x: 84, y: 24, w: 14, h: 51,
            type: "interactive",
            unlocked: false,
            onClick: function(game, e) {
                const txt = game.t().level2.objects.exit_door;
                if (this.unlocked) {
                    game.winLevel();
                    return;
                }
                if (game.selectedItem && game.selectedItem.id === "keycard") {
                    this.unlocked = true;
                    this.icon = "🔓";
                    game.removeItem("keycard");
                    game.addScore(50, e);
                    game.playSound("win");
                    game.effects.burst(e.clientX, e.clientY, "#ffb300");
                    game.renderRoom();
                    game.winLevel();
                } else {
                    game.playSound("error");
                    game.effects.shake();
                    game.showToast(txt.needCardToast);
                }
            }
        }
    ]
};
