(function () {
    "use strict";

    let isActive = false;
    let isAuto = false;
    let charIndex = 0;
    let targetText = "";
    let autoTimer = null;
    let ocrRunning = false;
    let currentWpm = 400;

    chrome.storage.sync.get(["wpm"], (data) => {
        if (data.wpm) currentWpm = data.wpm;
    });

    chrome.storage.onChanged.addListener((changes) => {
        if (changes.wpm) currentWpm = changes.wpm.newValue;
    });

    console.log("%c[MALXGMN] V8.2 chargé", "color:#00e5ff;font-weight:bold");

    const box = document.createElement("div");
    box.id = "malxgmn-status";
    box.style.cssText = "position:fixed;top:20px;left:50%;transform:translateX(-50%);padding:8px 20px;border-radius:40px;color:white;font-weight:900;font-size:13px;z-index:2147483647;font-family:Segoe UI,Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);pointer-events:none;letter-spacing:1px;text-transform:uppercase;background:#ff1744;";
    box.textContent = "MALXGMN : OFF";
    document.documentElement.appendChild(box);

    function setStatus(text, color) {
        box.textContent = text;
        box.style.background = color;
    }

    function getInput() {
        return document.querySelector("input.font-mono") ||
               document.querySelector('input[placeholder*="type" i]') ||
               document.querySelector('input[placeholder*="Start typing" i]') ||
               document.querySelector('input[type="text"]');
    }

    function getText() {
        const spans = document.querySelectorAll("[data-char-index]");
        if (spans.length) return Array.from(spans).map(s => s.textContent).join("");
        const old = document.querySelectorAll('.inputPanel span[unselectable="on"]');
        if (old.length) return Array.from(old).map(s => s.innerText).join("");
        return "";
    }

    function getIndex() {
        let idx = 0;
        for (const span of document.querySelectorAll("[data-char-index]")) {
            const cls = span.className || "";
            if (cls.includes("text-success") && !cls.includes("error")) {
                idx = parseInt(span.getAttribute("data-char-index"), 10) + 1;
            } else break;
        }
        return idx;
    }

    function setValue(input, value) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        setter.call(input, value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function stopAuto() {
        if (autoTimer) clearTimeout(autoTimer);
        autoTimer = null;
        isAuto = false;
        setStatus(isActive ? "MALXGMN : ON" : "MALXGMN : OFF", isActive ? "#00c853" : "#ff1744");
    }

    function humanDelay() {
        const base = Math.round(60000 / (currentWpm * 5));
        let d = base + (Math.random() * 26 - 12);
        if (Math.random() < 0.1) d += 20 + Math.random() * 35;
        if (Math.random() < 0.03) d += 50 + Math.random() * 70;
        return Math.max(12, Math.round(d));
    }

    document.addEventListener("keydown", function (e) {
        if (e.ctrlKey && e.shiftKey && (e.code === "KeyX" || e.key === "X" || e.key === "x")) {
            e.preventDefault();
            e.stopImmediatePropagation();
            stopAuto();
            isActive = !isActive;
            setStatus(isActive ? "MALXGMN : ON" : "MALXGMN : OFF", isActive ? "#00c853" : "#ff1744");
            if (isActive) {
                targetText = getText();
                charIndex = 0;
            }
            return;
        }

        if (e.ctrlKey && e.shiftKey && (e.code === "KeyY" || e.key === "Y" || e.key === "y")) {
            e.preventDefault();
            e.stopImmediatePropagation();

            if (isAuto) {
                stopAuto();
                return;
            }

            targetText = getText();
            charIndex = 0;
            if (!targetText) return;

            isActive = true;
            isAuto = true;
            setStatus("MALXGMN : AUTO " + currentWpm + " WPM", "#ff9100");

            const input = getInput();
            if (input) input.focus();

            function tick() {
                if (!isAuto) return;
                if (document.body.innerText.includes("High-Speed Verification")) {
                    stopAuto();
                    return;
                }

                const fresh = getText();
                if (fresh) targetText = fresh;

                const real = getIndex();
                if (real > charIndex) charIndex = real;

                if (charIndex >= targetText.length) {
                    stopAuto();
                    return;
                }

                const input = getInput();
                if (!input) {
                    stopAuto();
                    return;
                }

                const start = targetText.lastIndexOf(" ", charIndex - 1) + 1;
                setValue(input, targetText.substring(start, charIndex + 1));
                charIndex++;
                autoTimer = setTimeout(tick, humanDelay());
            }

            autoTimer = setTimeout(tick, 50);
        }
    }, true);

    document.addEventListener("keydown", function (e) {
        if (!isActive || isAuto) return;
        if (document.body.innerText.includes("High-Speed Verification")) return;

        const input = getInput();
        if (!input || document.activeElement !== input) return;
        if (e.key.length > 1 || e.ctrlKey || e.altKey || e.metaKey) return;

        const fresh = getText();
        if (fresh) targetText = fresh;
        if (!targetText) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        charIndex = getIndex();
        if (charIndex < targetText.length) {
            const start = targetText.lastIndexOf(" ", charIndex - 1) + 1;
            setValue(input, targetText.substring(start, charIndex + 1));
            charIndex++;
        }
    }, true);

    let wasDisabled = true;
    setInterval(() => {
        if (!isActive && !isAuto) return;
        const input = getInput();
        if (!input) return;
        if (input.disabled) {
            wasDisabled = true;
        } else if (wasDisabled) {
            wasDisabled = false;
            charIndex = 0;
            targetText = getText();
        }
    }, 400);

    async function captureImage() {
        const imgs = document.querySelectorAll('img[src*="/api/challenge/"], img[src*="image?attempt"]');
        for (const img of imgs) {
            try {
                const c = document.createElement("canvas");
                c.width = img.naturalWidth || img.width;
                c.height = img.naturalHeight || img.height;
                c.getContext("2d").drawImage(img, 0, 0);
                return c.toDataURL("image/png").split(",")[1];
            } catch (e) {}
        }
        return null;
    }

    async function solveOCR() {
        if (ocrRunning || typeof OPENAI_API_KEY === "undefined" || !OPENAI_API_KEY) return;
        ocrRunning = true;

        const base64 = await captureImage();
        if (!base64) {
            ocrRunning = false;
            return;
        }

        try {
            const res = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + OPENAI_API_KEY
                },
                body: JSON.stringify({
                    model: "gpt-4o",
                    messages: [{
                        role: "user",
                        content: [
                            { type: "text", text: "Extract the English text from the image. Return only the plain text." },
                            { type: "image_url", image_url: { url: "data:image/png;base64," + base64 } }
                        ]
                    }],
                    max_tokens: 400
                })
            });

            const data = await res.json();
            let text = (data.choices?.[0]?.message?.content || "").trim();

            if (/sorry|can't assist|cannot assist|unable/i.test(text) || text.length < 15) {
                ocrRunning = false;
                return;
            }

            text = text.replace(/^["']|["']$/g, "").trim();
            const input = getInput();
            if (input) {
                setValue(input, text);
                setTimeout(() => {
                    const btn = Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim().toLowerCase() === "submit");
                    if (btn) btn.click();
                }, 500);
            }
        } catch (e) {}
        setTimeout(() => { ocrRunning = false; }, 10000);
    }

    setInterval(() => {
        if ((!isActive && !isAuto) || ocrRunning) return;
        if (document.body.innerText.includes("High-Speed Verification") || document.body.innerText.includes("Type the text below to verify")) {
            solveOCR();
        }
    }, 1000);

})();
