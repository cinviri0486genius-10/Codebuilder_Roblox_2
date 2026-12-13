const levels = [
    {
        tag: "Desafío 1 • Bloque de Lava (6 líneas)",
        title: "Programa un bloque que elimine al jugador al tocarlo",
        desc: "Guarda la pieza en 'lava', conecta el evento Touched, busca el 'Humanoid' con FindFirstChild y pon su vida (Health) en 0.",
        hint: "1. local lava = script.Parent\n2. lava.Touched:Connect(function(hit)\n3.     local hum = hit.Parent:FindFirstChild('Humanoid')\n4.     if hum then\n5.         hum.Health = 0\n6.     end\n7. end)",
        workspaceName: "🌐 Workspace.Lava.Script",
        initialEmoji: "🟥",
        chips: [
            "    if hum then",
            "local lava = script.Parent",
            "        hum.Health = 0",
            "lava.Touched:Connect(function(hit)",
            "    end",
            "    local hum = hit.Parent:FindFirstChild('Humanoid')",
            "end)"
        ],
        solution: [
            "local lava = script.Parent",
            "lava.Touched:Connect(function(hit)",
            "    local hum = hit.Parent:FindFirstChild('Humanoid')",
            "    if hum then",
            "        hum.Health = 0",
            "    end",
            "end)"
        ],
        explanation: "Este es el script clásico de cualquier Obby: primero verificamos con 'if hum then' que lo que tocó la lava sea un personaje real antes de cambiar su salud.",
        applyVisual: (el, status) => {
            el.textContent = "🔥";
            el.classList.add("part-lava");
            status.textContent = "Bloque de Lava activo • Health = 0 al contacto";
        }
    },
    {
        tag: "Desafío 2 • Moneda Coleccionable (6 líneas)",
        title: "Haz que una moneda desaparezca y sume puntos",
        desc: "Al tocar la moneda, verifica si es un jugador, oculta la moneda (Transparency = 1), desactiva colisiones y destrúyela.",
        hint: "1. local moneda = script.Parent\n2. moneda.Touched:Connect(function(hit)\n3.     if hit.Parent:FindFirstChild('Humanoid') then\n4.         moneda.Transparency = 1\n5.         moneda:Destroy()\n6.     end\n7. end)",
        workspaceName: "🌐 Workspace.MonedaOro.Script",
        initialEmoji: "🪙",
        chips: [
            "        moneda:Destroy()",
            "moneda.Touched:Connect(function(hit)",
            "    end",
            "local moneda = script.Parent",
            "        moneda.Transparency = 1",
            "end)",
            "    if hit.Parent:FindFirstChild('Humanoid') then"
        ],
        solution: [
            "local moneda = script.Parent",
            "moneda.Touched:Connect(function(hit)",
            "    if hit.Parent:FindFirstChild('Humanoid') then",
            "        moneda.Transparency = 1",
            "        moneda:Destroy()",
            "    end",
            "end)"
        ],
        explanation: "El método :Destroy() elimina por completo el objeto del juego para que el jugador no pueda recoger la misma moneda dos veces.",
        applyVisual: (el, status) => {
            el.textContent = "💰";
            el.classList.add("part-coin");
            status.textContent = "Moneda programada • :Destroy() al recoger";
        }
    },
    {
        tag: "Desafío 3 • Puerta Automática con Temporizador (7 líneas)",
        title: "Abre una puerta al tocarla y ciérrala 3 segundos después",
        desc: "Al tocar la puerta, hazla semitransparente (0.8) y atravesable (CanCollide = false), espera 3 segundos y vuélvela a cerrar.",
        hint: "1. local puerta = script.Parent\n2. puerta.Touched:Connect(function()\n3.     puerta.Transparency = 0.8\n4.     puerta.CanCollide = false\n5.     task.wait(3)\n6.     puerta.Transparency = 0\n7.     puerta.CanCollide = true\n8. end)",
        workspaceName: "🌐 Workspace.PuertaSeguridad.Script",
        initialEmoji: "🚪",
        chips: [
            "    puerta.CanCollide = false",
            "    task.wait(3)",
            "local puerta = script.Parent",
            "    puerta.Transparency = 0",
            "puerta.Touched:Connect(function()",
            "    puerta.Transparency = 0.8",
            "    puerta.CanCollide = true",
            "end)"
        ],
        solution: [
            "local puerta = script.Parent",
            "puerta.Touched:Connect(function()",
            "    puerta.Transparency = 0.8",
            "    puerta.CanCollide = false",
            "    task.wait(3)",
            "    puerta.Transparency = 0",
            "    puerta.CanCollide = true",
            "end)"
        ],
        explanation: "Usando task.wait(3) entre dos estados de propiedades, creamos puertas temporales, puentes que desaparecen o trampas cronometradas.",
        applyVisual: (el, status) => {
            el.textContent = "🔓";
            el.classList.add("part-ghost");
            status.textContent = "Puerta automática • Temporizador de 3s";
        }
    },

    {
        tag: "Desafío 4 • Trampolín Impulsor (6 líneas)",
        title: "Lanza al jugador por los aires al pisar la plataforma",
        desc: "Cuando un personaje toque el trampolín, encuentra su 'HumanoidRootPart' y dale impulso vertical con AssemblyLinearVelocity.",
        hint: "1. local pad = script.Parent\n2. pad.Touched:Connect(function(hit)\n3.     local root = hit.Parent:FindFirstChild('HumanoidRootPart')\n4.     if root then\n5.         root.AssemblyLinearVelocity = Vector3.new(0, 100, 0)\n6.     end\n7. end)",
        workspaceName: "🌐 Workspace.Trampolin.Script",
        initialEmoji: "🟦",
        chips: [
            "    if root then",
            "pad.Touched:Connect(function(hit)",
            "        root.AssemblyLinearVelocity = Vector3.new(0, 100, 0)",
            "local pad = script.Parent",
            "    end",
            "    local root = hit.Parent:FindFirstChild('HumanoidRootPart')",
            "end)"
        ],
        solution: [
            "local pad = script.Parent",
            "pad.Touched:Connect(function(hit)",
            "    local root = hit.Parent:FindFirstChild('HumanoidRootPart')",
            "    if root then",
            "        root.AssemblyLinearVelocity = Vector3.new(0, 100, 0)",
            "    end",
            "end)"
        ],
        explanation: "HumanoidRootPart es el centro físico del personaje. Aplicar Vector3.new(0, 100, 0) a su velocidad lo impulsa hacia arriba en el eje Y.",
        applyVisual: (el, status) => {
            el.textContent = "🚀";
            el.style.background = "#0284c7";
            el.classList.add("part-jump");
            status.textContent = "Impulso activo: Vector3.new(0, 100, 0)";
        }
    },
    {
        tag: "Desafío 5 • Luz Intermitente en Ciclo (7 líneas)",
        title: "Crea una baliza de emergencia que cambie de color",
        desc: "Declara la luz, abre un ciclo infinito 'while true do', cambia a rojo, espera 1 segundo, cambia a blanco, espera 1 segundo y cierra.",
        hint: "1. local luz = script.Parent\n2. while true do\n3.     luz.BrickColor = BrickColor.new('Really red')\n4.     task.wait(1)\n5.     luz.BrickColor = BrickColor.new('White')\n6.     task.wait(1)\n7. end",
        workspaceName: "🌐 Workspace.Baliza.Script",
        initialEmoji: "🚨",
        chips: [
            "    luz.BrickColor = BrickColor.new('White')",
            "while true do",
            "    task.wait(1)",
            "local luz = script.Parent",
            "end",
            "    luz.BrickColor = BrickColor.new('Really red')",
            "    task.wait(1)"
        ],
        solution: [
            "local luz = script.Parent",
            "while true do",
            "    luz.BrickColor = BrickColor.new('Really red')",
            "    task.wait(1)",
            "    luz.BrickColor = BrickColor.new('White')",
            "    task.wait(1)",
            "end"
        ],
        explanation: "Alternar propiedades dentro de un ciclo 'while true do' con pausas de task.wait(1) permite animar luces, semáforos y plataformas móviles.",
        applyVisual: (el, status) => {
            el.textContent = "🚨";
            el.classList.add("part-lava");
            status.textContent = "Ciclo activo • Alternando rojo y blanco";
        }
    },
    {
        tag: "Desafío 6 • Power-Up de Súper Salto Temporal (8 líneas)",
        title: "Aumenta el salto del jugador durante 5 segundos",
        desc: "Activa UseJumpPower = true, sube JumpPower a 120, espera 5 segundos y regrésalo a su valor normal (50).",
        hint: "1. local pad = script.Parent\n2. pad.Touched:Connect(function(hit)\n3.     local hum = hit.Parent:FindFirstChild('Humanoid')\n4.     if hum then\n5.         hum.UseJumpPower = true\n6.         hum.JumpPower = 120\n7.         task.wait(5)\n8.         hum.JumpPower = 50\n9.     end\n10. end)",
        workspaceName: "🌐 Workspace.PowerUpSalto.Script",
        initialEmoji: "⚡",
        chips: [
            "        hum.JumpPower = 120",
            "    if hum then",
            "        hum.JumpPower = 50",
            "local pad = script.Parent",
            "        hum.UseJumpPower = true",
            "    local hum = hit.Parent:FindFirstChild('Humanoid')",
            "        task.wait(5)",
            "pad.Touched:Connect(function(hit)",
            "    end",
            "end)"
        ],
        solution: [
            "local pad = script.Parent",
            "pad.Touched:Connect(function(hit)",
            "    local hum = hit.Parent:FindFirstChild('Humanoid')",
            "    if hum then",
            "        hum.UseJumpPower = true",
            "        hum.JumpPower = 120",
            "        task.wait(5)",
            "        hum.JumpPower = 50",
            "    end",
            "end)"
        ],
        explanation: "¡Felicidades! Dominas eventos, búsqueda de hijos (FindFirstChild), condicionales, propiedades del Humanoid y temporizadores.",
        applyVisual: (el, status) => {
            el.textContent = "⚡";
            el.style.background = "#16a34a";
            el.classList.add("part-jump");
            status.textContent = "Power-Up completo: JumpPower 120 -> 50";
        }
    }
];

let currentIdx = 0;
let xp = 0;
let selectedLines = new Array();

const levelDisplay = document.getElementById("level-display");
const xpDisplay = document.getElementById("xp-display");
const missionTag = document.getElementById("mission-tag");
const missionTitle = document.getElementById("mission-title");
const missionDesc = document.getElementById("mission-desc");
const workspaceLabel = document.getElementById("workspace-label");
const robloxPart = document.getElementById("roblox-part");
const partStatus = document.getElementById("part-status");
const outputConsole = document.getElementById("output-console");
const codeBank = document.getElementById("code-bank");
const scriptArea = document.getElementById("script-area");
const lineCounter = document.getElementById("line-counter");

const clearBtn = document.getElementById("clear-btn");
const runBtn = document.getElementById("run-btn");
const hintBtn = document.getElementById("hint-btn");
const winModal = document.getElementById("win-modal");
const winExplanation = document.getElementById("win-explanation");
const nextBtn = document.getElementById("next-btn");

function loadMission(idx) {
    currentIdx = idx;
    const m = levels[idx];
    selectedLines = new Array();

    levelDisplay.textContent = idx + 1;
    missionTag.textContent = m.tag;
    missionTitle.textContent = m.title;
    missionDesc.textContent = m.desc;
    workspaceLabel.textContent = m.workspaceName;

    robloxPart.className = "roblox-part";
    robloxPart.style = "";
    robloxPart.textContent = m.initialEmoji;
    partStatus.textContent = "Esperando script...";
    logOutput("> Output: Consola de Roblox Studio lista...", false);
    winModal.classList.add("hidden");

    codeBank.innerHTML = "";
    m.chips.forEach(lineText => {
        const btn = document.createElement("button");
        btn.className = "code-chip";
        btn.textContent = `+  ${lineText}`;
        btn.addEventListener("click", () => {
            selectedLines.push(lineText);
            renderScriptArea();
        });
        codeBank.appendChild(btn);
    });

    renderScriptArea();
}

function renderScriptArea() {
    scriptArea.innerHTML = "";
    lineCounter.textContent = selectedLines.length;

    if (selectedLines.length === 0) {
        scriptArea.innerHTML = `<div class="empty-msg">Haz clic en las piezas de arriba para armar tu script...</div>`;
        return;
    }

    selectedLines.forEach((line, index) => {
        const row = document.createElement("div");
        row.className = "script-line";
        row.innerHTML = `
            <div class="line-text"><span class="line-num">${index + 1}</span>${line}</div>
            <div class="line-controls">
                <button class="line-btn up" title="Subir línea">▲</button>
                <button class="line-btn down" title="Bajar línea">▼</button>
                <button class="line-btn del" title="Quitar línea">✖</button>
            </div>
        `;

        row.querySelector(".up").addEventListener("click", () => {
            if (index > 0) {
                const temp = selectedLines[index - 1];
                selectedLines[index - 1] = selectedLines[index];
                selectedLines[index] = temp;
                renderScriptArea();
            }
        });

        row.querySelector(".down").addEventListener("click", () => {
            if (index < selectedLines.length - 1) {
                const temp = selectedLines[index + 1];
                selectedLines[index + 1] = selectedLines[index];
                selectedLines[index] = temp;
                renderScriptArea();
            }
        });

        row.querySelector(".del").addEventListener("click", () => {
            selectedLines.splice(index, 1);
            renderScriptArea();
        });

        scriptArea.appendChild(row);
    });
}

function logOutput(msg, isError) {
    outputConsole.textContent = msg;
    outputConsole.className = isError ? "output-console output-error" : "output-console";
}

runBtn.addEventListener("click", () => {
    const m = levels[currentIdx];

    if (selectedLines.length === 0) {
        logOutput("> Error: El script está vacío. Selecciona las líneas de código.", true);
        return;
    }

    const isCorrect =
        selectedLines.length === m.solution.length &&
        selectedLines.every((val, i) => val === m.solution[i]);

    if (isCorrect) {
        m.applyVisual(robloxPart, partStatus);
        xp += 150;
        xpDisplay.textContent = xp;
        logOutput("> ✅ ¡Script ejecutado sin errores en el servidor!", false);

        setTimeout(() => {
            winExplanation.textContent = m.explanation;
            nextBtn.textContent = currentIdx < levels.length - 1 ? "Siguiente Desafío ➔" : "🏆 Reiniciar Curso Pro";
            winModal.classList.remove("hidden");
        }, 900);
    } else {
        logOutput(`> ❌ Error de lógica u orden (tienes ${selectedLines.length} de ${m.solution.length} líneas esperadas). Usa ▲ ▼ para ordenar.`, true);
    }
});

clearBtn.addEventListener("click", () => {
    selectedLines = new Array();
    renderScriptArea();
    logOutput("> Editor limpiado.", false);
});

hintBtn.addEventListener("click", () => {
    alert("💡 Estructura del Script:\n\n" + levels[currentIdx].hint);
});

nextBtn.addEventListener("click", () => {
    if (currentIdx < levels.length - 1) {
        loadMission(currentIdx + 1);
    } else {
        xp = 0;
        xpDisplay.textContent = 0;
        loadMission(0);
    }
});

loadMission(0);

