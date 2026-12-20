
function openModule(module) {
    if (module === "imagem") {
        startImageTest();
        return;
    }

    if (module === "audio") {
        startAudioTest();
        return;
    }

    const names = {
        sistema: "Informações do sistema",
        relatorios: "Relatórios"
    };

    alert(names[module] + "\nMódulo em desenvolvimento.");
}

function startImageTest() {
    const colors = [
        "#ffffff",
        "#000000",
        "#ff0000",
        "#00ff00",
        "#0000ff",
        "#ffff00",
        "#00ffff",
        "#ff00ff"
    ];

    let current = 0;

    const test = document.createElement("div");
    test.id = "image-test";

    test.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: ${colors[current]};
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
        color: #888;
        cursor: pointer;
    `;

    test.innerHTML = `
        <div style="text-align:center">
            <h2>TESTE DE IMAGEM</h2>
            <p>Clique ou pressione ENTER para mudar de cor</p>
            <p>ESC para sair</p>
            <p id="color-number">1 / ${colors.length}</p>
        </div>
    `;

    document.body.appendChild(test);

    function changeColor() {
        current++;

        if (current >= colors.length) {
            current = 0;
        }

        test.style.background = colors[current];

        document.getElementById("color-number").textContent =
            `${current + 1} / ${colors.length}`;
    }

    function exitTest() {
        test.remove();
        document.removeEventListener("keydown", handleKey);
    }

    function handleKey(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            changeColor();
        }

        if (event.key === "Escape") {
            exitTest();
        }
    }

    test.addEventListener("click", changeColor);
    document.addEventListener("keydown", handleKey);
}

function startAudioTest() {
    const panel = document.createElement("div");

    panel.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: #080d18;
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
        text-align: center;
    `;

    panel.innerHTML = `
        <h1 style="color:#55aaff">TESTE DE ÁUDIO</h1>
        <p>Pressione o botão abaixo para reproduzir o som.</p>
        <button id="play-sound" style="
            padding: 18px 35px;
            background: #55aaff;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
        ">REPRODUZIR SOM</button>
        <p id="audio-status">Aguardando teste...</p>
        <p>ESC para voltar</p>
    `;

    document.body.appendChild(panel);

    document.getElementById("play-sound").onclick = async function() {
        try {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                throw new Error("AudioContext não disponível.");
            }

            const audio = new AudioContextClass();

            await audio.resume();

            const oscillator = audio.createOscillator();
            const gain = audio.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = 440;
            gain.gain.value = 0.15;

            oscillator.connect(gain);
            gain.connect(audio.destination);

            oscillator.start();
            oscillator.stop(audio.currentTime + 2);

            document.getElementById("audio-status").textContent =
                "Teste reproduzido. Você ouviu o som?";

            oscillator.onended = function() {
                audio.close();
            };

        } catch (error) {
            document.getElementById("audio-status").textContent =
                "Não foi possível reproduzir o áudio.";
            console.error(error);
        }
    };

    function closeAudio(event) {
        if (event.key === "Escape") {
            panel.remove();
            document.removeEventListener("keydown", closeAudio);
        }
    }

    document.addEventListener("keydown", closeAudio);
}




const REPORT_KEY = "tvDiagnosticReports";

function getReports() {
    try {
        return JSON.parse(localStorage.getItem(REPORT_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveReport(name, details) {
    const reports = getReports();

    reports.unshift({
        name: name,
        details: details,
        date: new Date().toLocaleString("pt-BR")
    });

    localStorage.setItem(REPORT_KEY, JSON.stringify(reports.slice(0, 50)));
}

function openModule(module) {
    if (module === "imagem") {
        startImageTest();
        return;
    }

    if (module === "audio") {
        startAudioTest();
        return;
    }

    if (module === "sistema") {
        showSystemInfo();
        return;
    }

    if (module === "relatorios") {
        showReports();
    }
}

function createPanel(title) {
    const panel = document.createElement("div");

    panel.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 10000;
        background: #080d18;
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
        text-align: center;
        padding: 30px;
        overflow-y: auto;
    `;

    const heading = document.createElement("h1");
    heading.textContent = title;
    heading.style.color = "#55aaff";
    panel.appendChild(heading);

    document.body.appendChild(panel);

    return panel;
}

function addBackButton(panel) {
    const button = document.createElement("button");

    button.textContent = "VOLTAR";
    button.style.cssText = `
        margin-top: 25px;
        padding: 14px 30px;
        background: #55aaff;
        color: #080d18;
        border: none;
        border-radius: 7px;
        font-size: 16px;
        cursor: pointer;
    `;

    button.onclick = () => panel.remove();

    panel.appendChild(button);

    function handleKey(event) {
        if (event.key === "Escape") {
            panel.remove();
            document.removeEventListener("keydown", handleKey);
        }
    }

    document.addEventListener("keydown", handleKey);
}

function startImageTest() {
    const colors = [
        "#ffffff",
        "#000000",
        "#ff0000",
        "#00ff00",
        "#0000ff",
        "#ffff00",
        "#00ffff",
        "#ff00ff"
    ];

    let current = 0;

    const test = document.createElement("div");

    test.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: ${colors[current]};
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: Arial, sans-serif;
        color: #888;
        cursor: pointer;
    `;

    test.innerHTML = `
        <div style="text-align:center">
            <h2>TESTE DE IMAGEM</h2>
            <p>Clique ou pressione ENTER para mudar de cor</p>
            <p>ESC para sair</p>
            <p id="color-number">1 / ${colors.length}</p>
        </div>
    `;

    document.body.appendChild(test);
    saveReport("Teste de imagem", "Teste iniciado com 8 padrões de cores.");

    function changeColor() {
        current++;

        if (current >= colors.length) {
            current = 0;
        }

        test.style.background = colors[current];

        document.getElementById("color-number").textContent =
            `${current + 1} / ${colors.length}`;
    }

    function exitTest() {
        test.remove();
        document.removeEventListener("keydown", handleKey);
    }

    function handleKey(event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            changeColor();
        }

        if (event.key === "Escape") {
            exitTest();
        }
    }

    test.addEventListener("click", changeColor);
    document.addEventListener("keydown", handleKey);
}

function startAudioTest() {
    const panel = createPanel("TESTE DE ÁUDIO");

    const description = document.createElement("p");
    description.textContent = "Pressione o botão para reproduzir um som de teste.";
    panel.appendChild(description);

    const button = document.createElement("button");

    button.textContent = "REPRODUZIR SOM";
    button.style.cssText = `
        padding: 18px 35px;
        background: #55aaff;
        border: none;
        border-radius: 8px;
        font-size: 18px;
        cursor: pointer;
    `;

    panel.appendChild(button);

    const status = document.createElement("p");
    status.textContent = "Aguardando teste...";
    panel.appendChild(status);

    button.onclick = async function() {
        try {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                throw new Error("Áudio não disponível.");
            }

            const audio = new AudioContextClass();
            await audio.resume();

            const oscillator = audio.createOscillator();
            const gain = audio.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = 440;
            gain.gain.value = 0.15;

            oscillator.connect(gain);
            gain.connect(audio.destination);

            oscillator.start();
            oscillator.stop(audio.currentTime + 2);

            status.textContent = "Som reproduzido. Você conseguiu ouvir?";

            saveReport("Teste de áudio", "Tom de 440 Hz reproduzido.");

            oscillator.onended = function() {
                audio.close();
            };

        } catch (error) {
            status.textContent = "Não foi possível reproduzir o áudio.";
            console.error(error);
        }
    };

    addBackButton(panel);
}

function showSystemInfo() {
    const panel = createPanel("INFORMAÇÕES DO SISTEMA");

    const userAgent = navigator.userAgent || "Não disponível";

    const isWebOS = /web0s|webos/i.test(userAgent);

    const information = [
        ["Navegador", navigator.appName || "Não identificado"],
        ["Sistema", navigator.platform || "Não identificado"],
        ["Resolução", `${screen.width} x ${screen.height}`],
        ["Área disponível", `${window.innerWidth} x ${window.innerHeight}`],
        ["Idioma", navigator.language || "Não identificado"],
        ["WebOS", isWebOS ? "Possível ambiente webOS detectado" : "Não identificado"],
        ["Memória do navegador", navigator.deviceMemory ? navigator.deviceMemory + " GB" : "Não disponível"]
    ];

    information.forEach(([name, value]) => {
        const line = document.createElement("p");
        line.style.cssText = `
            width: 100%;
            max-width: 650px;
            padding: 10px;
            background: #111d30;
            border: 1px solid #263d5d;
            border-radius: 6px;
            text-align: left;
        `;

        line.textContent = name + ": " + value;
        panel.appendChild(line);
    });

    const note = document.createElement("p");
    note.style.color = "#8998ad";
    note.textContent =
        "Algumas informações dependem do navegador e podem não estar disponíveis.";

    panel.appendChild(note);

    saveReport("Informações do sistema", "Consulta de informações realizada.");

    addBackButton(panel);
}

function showReports() {
    const panel = createPanel("RELATÓRIOS");

    const reports = getReports();

    if (reports.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Nenhum teste registrado ainda.";
        panel.appendChild(empty);
    } else {
        reports.forEach(report => {
            const card = document.createElement("div");

            card.style.cssText = `
                width: 100%;
                max-width: 650px;
                padding: 15px;
                margin: 7px;
                background: #111d30;
                border: 1px solid #263d5d;
                border-radius: 8px;
                text-align: left;
            `;

            const title = document.createElement("h3");
            title.style.color = "#55aaff";
            title.textContent = report.name;

            const details = document.createElement("p");
            details.textContent = report.details;

            const date = document.createElement("small");
            date.style.color = "#8998ad";
            date.textContent = report.date;

            card.appendChild(title);
            card.appendChild(details);
            card.appendChild(date);

            panel.appendChild(card);
        });
    }

    const clearButton = document.createElement("button");

    clearButton.textContent = "APAGAR HISTÓRICO";
    clearButton.style.cssText = `
        margin-top: 15px;
        padding: 12px 22px;
        background: #a83245;
        color: white;
        border: none;
        border-radius: 7px;
        cursor: pointer;
    `;

    clearButton.onclick = function() {
        if (confirm("Deseja apagar todos os relatórios?")) {
            localStorage.removeItem(REPORT_KEY);
            panel.remove();
            showReports();
        }
    };

    panel.appendChild(clearButton);

    addBackButton(panel);
}
