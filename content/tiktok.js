let enabled = true;
let pauseTimer = null;

function update() {
    const existing = document.getElementById("unscroll-block");

    if (enabled) {
        if (existing) return;

        // Explicit on every element so TikTok's CSS can't override it
        const base = `
            font-family: Arial, sans-serif;
            color: #15370D;
            text-align: center;
            text-indent: 0;
            letter-spacing: normal;
            line-height: normal;
            box-sizing: content-box;
            padding: 0;
        `;

        const screen = document.createElement("div");
        screen.id = "unscroll-block";
        screen.style.cssText = `
            ${base}
            position: fixed;
            inset: 0;
            background: #FFF2B4;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            z-index: 2147483647;
        `;

        const card = document.createElement("div");
        card.style.cssText = `
            ${base}
            background: #728E6D;
            padding: 40px 58px;
            border-radius: 16px;
            border: 1px solid #728E6D;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            max-width: 420px;
            font-size: 40px;
            word-spacing: normal;
            font-kerning: normal;
        `;

card.innerHTML = `
    <h1 style="${base} font-size: 80px; font-weight: bold; margin: 0 0 0 0;">Unscroll.</h1>
    <h2 style="${base} font-size: 60px; font-weight: bold; margin: 0 0 12px 0;">Not this time.</h2>
    <p style="${base} font-size: 40px; line-height: 1.15; font-weight: normal; margin: 0 0 12px 0;">You've chosen to keep short-form videos out of your feed.</p>
`;
        const but = document.createElement("button");
        but.innerText = "go back";
        but.id = "myButton";
        but.style.cssText = `
            margin-top: 16px;
            padding: 10px 20px;
            font-family: Arial, sans-serif;
            font-size: 16px;
            line-height: 1;
            color: #fff;
            background: #244b3c;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        `;
        but.addEventListener("click", () => {
            if (history.length > 1) {
                history.back();
            } else {
                location.href = "https://www.google.com/";
            }
        });

        card.appendChild(but);
        screen.appendChild(card);
        document.body.appendChild(screen);

        // TikTok autoplays, so keep videos paused behind the overlay
        pauseTimer = setInterval(() => {
            document.querySelectorAll("video").forEach((v) => v.pause());
        }, 500);
    } else {
        existing?.remove();
        clearInterval(pauseTimer);
        pauseTimer = null;
    }
}

chrome.storage.local.get({ tiktokEnabled: true }, (result) => {
    enabled = result.tiktokEnabled;
    update();
});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.tiktokEnabled) {
        enabled = changes.tiktokEnabled.newValue;
        update();
    }
});