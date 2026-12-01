class BioQuestEngine {
    constructor(levelsList) {
        this.levels = levelsList;
        this.currentLevelIndex = 0;
        this.level = this.levels[0];
        this.lang = localStorage.getItem("bioquest_lang") || "uz";
        this.inventory = [];
        this.selectedItem = null;
        this.score = 100;
        this.seconds = 0;
        this.hintIndex = 0;
        this.timerInterval = null;
        this.toastTimeout = null;
        this.audioCtx = null;
        this.effects = new BioEffects("room-viewport");
        this.menu = null;

        this.init();
    }

    t() {
        return LANG_DATA[this.lang] || LANG_DATA.uz;
    }

    lvlT() {
        return this.t()[this.level.langKey];
    }

    getItemName(item) {
        return this.t().items[item.id] || item.id;
    }

    init() {
        this.bindEvents();
        this.loadLevel(0, true);
        this.startTimer();
        this.menu = new BioMenu(this);
    }

    loadLevel(index, isInit = false) {
        this.currentLevelIndex = index;
        this.level = this.levels[index];
        this.inventory = [];
        this.selectedItem = null;
        this.hintIndex = 0;

        const scene = document.getElementById("room-scene");
        if (this.level.themeBg) {
            scene.style.background = this.level.themeBg;
        }

        this.applyLanguage(this.lang, isInit);
        if (!isInit) {
            this.showToast(this.t().ui.welcomeToast);
        }
    }

    applyLanguage(newLang, isInit = false) {
        this.lang = newLang;
        localStorage.setItem("bioquest_lang", newLang);
        document.documentElement.lang = newLang;

        const pack = this.t();
        const lvlTxt = this.lvlT();
        document.title = pack.ui.appTitle;
        document.getElementById("btn-room-title").textContent = lvlTxt.title;
        document.getElementById("btn-hint").textContent = pack.ui.hintBtn;

        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.lang === newLang);
        });

        this.renderRoom();
        this.renderInventory();
        if (this.menu) {
            this.menu.renderMenu();
        }
        if (!isInit) {
            this.playSound("click");
        }
    }

    bindEvents() {
        document.getElementById("close-puzzle").onclick = () => {
            this.playSound("click");
            this.closeModal();
        };

        document.getElementById("puzzle-modal").onclick = (e) => {
            if (e.target.id === "puzzle-modal") {
                this.closeModal();
            }
        };

        document.getElementById("btn-hint").onclick = () => {
            this.useHint();
        };

        document.getElementById("btn-room-title").onclick = () => {
            this.showToast(this.lvlT().title + " — " + this.t().ui.roomInfoToast);
        };

        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.onclick = () => {
                this.applyLanguage(btn.dataset.lang);
            };
        });

        const slots = document.querySelectorAll(".inv-slot");
        slots.forEach((slot, idx) => {
            slot.onclick = () => {
                this.selectInventorySlot(idx);
            };
        });
    }

    startTimer() {
        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.seconds++;
            const mins = String(Math.floor(this.seconds / 60)).padStart(2, "0");
            const secs = String(this.seconds % 60).padStart(2, "0");
            document.getElementById("timer").textContent = `${mins}:${secs}`;
        }, 1000);
    }

    addScore(points, eventObj = null) {
        this.score = Math.max(0, this.score + points);
        document.getElementById("score").textContent = this.score;

        if (this.effects && eventObj) {
            const sign = points > 0 ? `+${points} 🧬` : `${points}`;
            const color = points > 0 ? "#2e7d32" : "#d32f2f";
            this.effects.floatingText(eventObj.clientX, eventObj.clientY, sign, color);
        }
    }

    showToast(msg) {
        const toast = document.getElementById("toast-message");
        toast.textContent = msg;
        toast.classList.remove("hidden");
        clearTimeout(this.toastTimeout);
        this.toastTimeout = setTimeout(() => {
            toast.classList.add("hidden");
        }, 3400);
    }

    openModal(title, htmlContent) {
        this.playSound("click");
        document.getElementById("puzzle-title").textContent = title;
        document.getElementById("puzzle-content").innerHTML = htmlContent;
        document.getElementById("puzzle-modal").classList.remove("hidden");
    }

    closeModal() {
        document.getElementById("puzzle-modal").classList.add("hidden");
    }

    addItem(item) {
        this.inventory.push(item);
        this.selectedItem = item;
        this.renderInventory();
    }

    removeItem(itemId) {
        this.inventory = this.inventory.filter(i => i.id !== itemId);
        if (this.selectedItem && this.selectedItem.id === itemId) {
            this.selectedItem = null;
        }
        this.renderInventory();
    }

    selectInventorySlot(index) {
        if (!this.inventory[index]) return;
        this.playSound("click");
        const clickedItem = this.inventory[index];
        const name = this.getItemName(clickedItem);

        if (this.selectedItem && this.selectedItem.id === clickedItem.id) {
            this.selectedItem = null;
            this.showToast(this.t().ui.deselectedToast.replace("{name}", name));
        } else {
            this.selectedItem = clickedItem;
            this.showToast(this.t().ui.selectedToast.replace("{name}", name));
        }
        this.renderInventory();
    }

    renderInventory() {
        const slots = document.querySelectorAll(".inv-slot");
        slots.forEach((slot, idx) => {
            const item = this.inventory[idx];
            slot.classList.remove("selected");
            if (item) {
                slot.textContent = item.icon;
                slot.title = this.getItemName(item);
                if (this.selectedItem && this.selectedItem.id === item.id) {
                    slot.classList.add("selected");
                }
            } else {
                slot.textContent = "";
                slot.title = "";
            }
        });
    }

    renderRoom() {
        const scene = document.getElementById("room-scene");
        scene.innerHTML = "";
        const lvlTxt = this.lvlT();

        this.level.decorations.forEach(dec => {
            const el = document.createElement("div");
            el.style.position = "absolute";
            el.style.left = dec.x + "%";
            el.style.top = dec.y + "%";
            el.style.width = dec.w + "%";
            el.style.height = dec.h + "%";

            if (dec.type === "table") {
                el.style.background = "linear-gradient(180deg, #8d6e63 0%, #5d4037 100%)";
                el.style.borderRadius = "8px";
                el.style.boxShadow = "0 8px 16px rgba(0,0,0,0.25)";
                el.style.borderTop = "4px solid #bcaaa4";
            } else if (dec.type === "shelf") {
                el.style.background = "#78909c";
                el.style.borderRadius = "4px";
                el.style.boxShadow = "0 4px 6px rgba(0,0,0,0.2)";
            } else if (dec.type === "window") {
                el.style.background = "linear-gradient(135deg, #e1f5fe 0%, #b3e5fc 100%)";
                el.style.border = "4px solid #546e7a";
                el.style.borderRadius = "8px";
                el.style.display = "flex";
                el.style.alignItems = "center";
                el.style.justifyContent = "center";
                el.style.color = "#0277bd";
                el.style.fontWeight = "bold";
                el.style.fontSize = "14px";
                el.textContent = lvlTxt.windowLabel;
            }
            scene.appendChild(el);
        });

        this.level.objects.forEach(obj => {
            if (obj.collected) return;

            const objTxt = lvlTxt.objects[obj.id];
            const spot = document.createElement("div");
            spot.className = "hotspot";
            spot.style.left = obj.x + "%";
            spot.style.top = obj.y + "%";
            spot.style.width = obj.w + "%";
            spot.style.height = obj.h + "%";
            spot.title = objTxt.name;

            if (obj.id === "exit_door") {
                spot.style.background = obj.unlocked
                    ? "linear-gradient(180deg, #a5d6a7 0%, #66bb6a 100%)"
                    : "linear-gradient(180deg, #546e7a 0%, #37474f 100%)";
                spot.style.border = "4px solid #263238";
                spot.style.borderRadius = "10px 10px 0 0";
                spot.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
            }

            const iconSpan = document.createElement("span");
            iconSpan.style.fontSize = obj.id === "exit_door" ? "44px" : "36px";
            iconSpan.textContent = obj.icon;
            spot.appendChild(iconSpan);

            const labelSpan = document.createElement("span");
            labelSpan.style.fontSize = "11px";
            labelSpan.style.background = "rgba(255,255,255,0.88)";
            labelSpan.style.color = "#263238";
            labelSpan.style.padding = "2px 6px";
            labelSpan.style.borderRadius = "6px";
            labelSpan.style.marginTop = "2px";
            labelSpan.style.fontWeight = "bold";
            labelSpan.style.textAlign = "center";
            labelSpan.textContent = objTxt.name;
            spot.appendChild(labelSpan);

            spot.onclick = (e) => this.handleObjectClick(obj, e);
            scene.appendChild(spot);
        });
    }

    handleObjectClick(obj, e) {
        const objTxt = this.lvlT().objects[obj.id];
        if (obj.type === "pickup") {
            obj.collected = true;
            this.addItem(obj.item);
            this.addScore(15, e);
            this.playSound("pickup");
            if (this.effects && e) this.effects.burst(e.clientX, e.clientY, "#43a047");
            this.showToast(objTxt.pickupMsg);
            this.renderRoom();
        } else if (obj.type === "inspect") {
            this.openModal(objTxt.modalTitle, objTxt.contentHTML);
        } else if (obj.type === "interactive" && typeof obj.onClick === "function") {
            obj.onClick(this, e);
        }
    }

    useHint() {
        const hints = this.lvlT().hints;
        const hint = hints[this.hintIndex % hints.length];
        this.hintIndex++;
        this.addScore(-10);
        this.playSound("click");
        this.openModal(this.t().ui.hintModalTitle, `
            <p style="margin:14px 0; font-size:15px; line-height:1.5; color:#263238;">${hint}</p>
        `);
    }

    winLevel() {
        const timeText = document.getElementById("timer").textContent;
        const ui = this.t().ui;
        const roomName = this.lvlT().title;
        const hasNext = this.currentLevelIndex + 1 < this.levels.length;

        if (hasNext && this.menu) {
            this.menu.unlockNext(this.currentLevelIndex + 2);
        } else {
            clearInterval(this.timerInterval);
        }

        const actionBtn = hasNext
            ? `<button id="next-room-btn" style="background:#43a047; color:#fff; border:none; padding:10px 22px; border-radius:8px; font-weight:bold; cursor:pointer; font-size:15px;">${ui.nextRoomBtn}</button>`
            : `<button onclick="location.reload()" style="background:#ff9800; color:#fff; border:none; padding:10px 22px; border-radius:8px; font-weight:bold; cursor:pointer; font-size:15px;">${ui.replayBtn}</button>`;

        this.openModal(ui.winTitle, `
            <div style="padding:10px 0;">
                <p style="font-size:16px; color:#2e7d32; font-weight:bold;">${ui.winSubtitle.replace("{room}", roomName)}</p>
                <p style="margin:10px 0; color:#37474f;">${ui.winTime} <strong>${timeText}</strong></p>
                <p style="margin-bottom:16px; color:#37474f;">${ui.winScore} <strong>${this.score} 🧬</strong></p>
                ${actionBtn}
            </div>
        `);

        if (hasNext) {
            setTimeout(() => {
                const nextBtn = document.getElementById("next-room-btn");
                if (nextBtn) {
                    nextBtn.onclick = () => {
                        this.closeModal();
                        this.loadLevel(this.currentLevelIndex + 1);
                    };
                }
            }, 30);
        }
    }

    playSound(type) {
        try {
            if (!this.audioCtx) {
                this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            const ctx = this.audioCtx;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            const now = ctx.currentTime;
            if (type === "click") {
                osc.frequency.setValueAtTime(520, now);
                gain.gain.setValueAtTime(0.08, now);
                osc.start(now);
                osc.stop(now + 0.06);
            } else if (type === "pickup") {
                osc.frequency.setValueAtTime(440, now);
                osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
                gain.gain.setValueAtTime(0.12, now);
                osc.start(now);
                osc.stop(now + 0.16);
            } else if (type === "drop") {
                osc.frequency.setValueAtTime(700, now);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.18);
                gain.gain.setValueAtTime(0.12, now);
                osc.start(now);
                osc.stop(now + 0.2);
            } else if (type === "unlock") {
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.setValueAtTime(900, now + 0.1);
                gain.gain.setValueAtTime(0.12, now);
                osc.start(now);
                osc.stop(now + 0.22);
            } else if (type === "error") {
                osc.type = "sawtooth";
                osc.frequency.setValueAtTime(160, now);
                gain.gain.setValueAtTime(0.1, now);
                osc.start(now);
                osc.stop(now + 0.2);
                if (navigator.vibrate) navigator.vibrate(120);
            } else if (type === "win") {
                osc.frequency.setValueAtTime(523.25, now);
                osc.frequency.setValueAtTime(659.25, now + 0.12);
                osc.frequency.setValueAtTime(783.99, now + 0.24);
                osc.frequency.setValueAtTime(1046.50, now + 0.36);
                gain.gain.setValueAtTime(0.15, now);
                osc.start(now);
                osc.stop(now + 0.55);
            }
        } catch (e) {}
    }
}

window.addEventListener("DOMContentLoaded", () => {
    window.game = new BioQuestEngine([LEVEL_1, LEVEL_2, LEVEL_3, LEVEL_4, LEVEL_5]);
});
