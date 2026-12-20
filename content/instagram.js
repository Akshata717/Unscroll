let enabled = true;

function update() {
    const existing = document.getElementById("unscroll-block");

    if (enabled && location.pathname.includes("/reel")) {
        if (existing) {
            return;
        }

        const screen = document.createElement("div");
        screen.id = "unscroll-block";

        screen.style.cssText = `
            position: fixed;
            inset: 0;
            background: #FFF2B4;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            font-family: Arial, sans-serif;
            color: #15370D;
            z-index: 999999;
            text-align: center;
        `;

        const card = document.createElement("div");
        card.style.cssText = `
            background: #728E6D;
            padding: 40px 58px;
            border-radius: 16px;
            border: 1px solid #728E6D;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            max-width: 420px;
            line-height: 1.2;
        `;

        card.innerHTML = `
            <h1 style="font-size: 80px; margin: 0 0 4px 0; font-weight: bold; line-height: 1.2; color: #15370D;">Unscroll.</h1>
            <h2 style="font-size: 60px; margin: 0 0 16px 0; font-weight: bold; line-height: 1.2; color: #15370D;">Not this time.</h2>
            <p style="font-size: 40px; margin: 0 0 16px 0; font-weight: normal; line-height: 1.2;">You've chosen to keep short-form videos out of your feed.</p>
        `;
        const but = document.createElement("button");
        but.innerText = "go back to instagram";
        but.id = "myButton";
        but.style.cssText = `
            margin-top: 16px;
            padding: 10px 20px;
            font-size: 16px;
            color: #fff;
            background: #244b3c;
            border: none;
            border-radius: 8px;
            cursor: pointer;
        `;
        but.addEventListener("click", () => {
            location.href = "https://www.instagram.com/";
        });

        card.appendChild(but);
        screen.appendChild(card);
        document.body.appendChild(screen);
        document.querySelectorAll("video").forEach((v) => v.pause());
    } else if (existing) {
        existing.remove();
    }
}

chrome.storage.local.get({ instagramEnabled: true }, (result) => {
    enabled = result.instagramEnabled;
    update();
});

chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.instagramEnabled) {
        enabled = changes.instagramEnabled.newValue;
        update();
    }
});

setInterval(update, 500);