class BioMenu {
    constructor(engine) {
        this.engine = engine;
        this.unlockedCount = Number(localStorage.getItem("bioquest_unlocked") || "1");
        this.bindMenuEvents();
        this.renderMenu();
    }

    unlockNext(levelNumber) {
        if (levelNumber > this.unlockedCount) {
            this.unlockedCount = levelNumber;
            localStorage.setItem("bioquest_unlocked", String(this.unlockedCount));
        }
    }

    bindMenuEvents() {
        const homeBtn = document.getElementById("btn-home-menu");
        if (homeBtn) {
            homeBtn.onclick = () => {
                this.engine.playSound("click");
                this.show();
            };
        }

        const rulesBtn = document.getElementById("btn-menu-rules");
        if (rulesBtn) {
            rulesBtn.onclick = () => {
                const m = this.engine.t().menu;
                this.engine.openModal(m.rulesTitle, m.rulesHTML);
            };
        }
    }

    show() {
        this.renderMenu();
        document.getElementById("start-menu-overlay").classList.remove("hidden");
    }

    hide() {
        document.getElementById("start-menu-overlay").classList.add("hidden");
    }

    renderMenu() {
        const pack = this.engine.t();
        const m = pack.menu;

        document.getElementById("menu-main-title").textContent = pack.ui.appTitle;
        document.getElementById("menu-subtitle").textContent = m.subtitle;
        document.getElementById("btn-menu-rules").textContent = m.rulesBtn;

        document.querySelectorAll(".menu-lang-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.lang === this.engine.lang);
            btn.onclick = () => {
                this.engine.applyLanguage(btn.dataset.lang);
                this.renderMenu();
            };
        });

        const grid = document.getElementById("rooms-grid");
        grid.innerHTML = "";

        const roomKeys = ["level1", "level2", "level3", "level4", "level5"];
        const roomIcons = ["🔬", "🧬", "🌿", "🫀", "🌍"];

        roomKeys.forEach((key, idx) => {
            const roomNum = idx + 1;
            const isUnlocked = roomNum <= this.unlockedCount;
            const card = document.createElement("button");
            card.className = "room-card" + (isUnlocked ? "" : " locked");
            card.innerHTML = `
                <div class="room-icon">${isUnlocked ? roomIcons[idx] : "🔒"}</div>
                <div class="room-name">${pack[key].title}</div>
                <div class="room-status">${isUnlocked ? m.playLabel : m.lockedLabel}</div>
            `;

            card.onclick = () => {
                if (!isUnlocked) {
                    this.engine.playSound("error");
                    this.engine.showToast(m.lockedToast);
                    return;
                }
                this.engine.playSound("click");
                this.hide();
                this.engine.loadLevel(idx);
            };

            grid.appendChild(card);
        });
    }
}
