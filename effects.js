class BioEffects {
    constructor(containerId) {
        this.viewport = document.getElementById(containerId);
        this.canvas = document.createElement("canvas");
        this.canvas.id = "fx-canvas";
        this.canvas.style.position = "absolute";
        this.canvas.style.inset = "0";
        this.canvas.style.width = "100%";
        this.canvas.style.height = "100%";
        this.canvas.style.pointerEvents = "none";
        this.canvas.style.zIndex = "15";
        this.viewport.appendChild(this.canvas);

        this.ctx = this.canvas.getContext("2d");
        this.ambientParticles = [];
        this.burstParticles = [];
        this.floatingTexts = [];

        this.resize();
        window.addEventListener("resize", () => this.resize());
        this.initAmbient();
        this.animate();
    }

    resize() {
        const rect = this.viewport.getBoundingClientRect();
        this.canvas.width = rect.width || 800;
        this.canvas.height = rect.height || 480;
    }

    initAmbient() {
        this.ambientParticles = [];
        for (let i = 0; i < 24; i++) {
            this.ambientParticles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                r: 2 + Math.random() * 3.5,
                vx: (Math.random() - 0.5) * 0.4,
                vy: -0.2 - Math.random() * 0.45,
                alpha: 0.25 + Math.random() * 0.45,
                color: Math.random() > 0.5 ? "#66bb6a" : "#29b6f6"
            });
        }
    }

    burst(clientX, clientY, color = "#ffb300") {
        const rect = this.canvas.getBoundingClientRect();
        const x = clientX ? clientX - rect.left : this.canvas.width / 2;
        const y = clientY ? clientY - rect.top : this.canvas.height / 2;

        for (let i = 0; i < 20; i++) {
            const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.3;
            const speed = 1.5 + Math.random() * 3.5;
            this.burstParticles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                r: 3 + Math.random() * 3,
                life: 1.0,
                decay: 0.025 + Math.random() * 0.02,
                color
            });
        }
    }

    floatingText(clientX, clientY, text, color = "#2e7d32") {
        const rect = this.canvas.getBoundingClientRect();
        const x = clientX ? clientX - rect.left : this.canvas.width / 2;
        const y = clientY ? clientY - rect.top : this.canvas.height / 2;

        this.floatingTexts.push({
            x,
            y,
            text,
            color,
            life: 1.0
        });
    }

    shake() {
        const container = document.getElementById("game-container");
        container.classList.remove("shake-anim");
        void container.offsetWidth;
        container.classList.add("shake-anim");
    }

    animate() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.clearRect(0, 0, w, h);

        // 1. Fon zarralari (Ambient bio-spores)
        this.ambientParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -10) {
                p.y = h + 10;
                p.x = Math.random() * w;
            }
            if (p.x < -10) p.x = w + 10;
            if (p.x > w + 10) p.x = -10;

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // 2. Portlash uchqunlari (Click/Action bursts)
        for (let i = this.burstParticles.length - 1; i >= 0; i--) {
            const p = this.burstParticles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.06;
            p.life -= p.decay;

            if (p.life <= 0) {
                this.burstParticles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // 3. Uchuvchi ball matnlari (+25 🧬)
        for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
            const ft = this.floatingTexts[i];
            ft.y -= 1.1;
            ft.life -= 0.018;

            if (ft.life <= 0) {
                this.floatingTexts.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = ft.life;
            ctx.font = "bold 18px 'Segoe UI', sans-serif";
            ctx.textAlign = "center";
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#ffffff";
            ctx.strokeText(ft.text, ft.x, ft.y);
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.restore();
        }

        requestAnimationFrame(() => this.animate());
    }
}
