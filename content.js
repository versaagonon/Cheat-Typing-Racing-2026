/**
 * MALXGMN TypeRacer Elite V6.0 - React-Compatible
 * Developed by: FIND HACK QUIT
 * GITHUB: VERSAAGONON
 */

(function () {
    let isActive = false;
    let charIndex = 0;
    let targetText = "";
    let hideTimeout;

    console.log(
        "%c[MALXGMN] V6.0 React-Mode Activated. Ctrl+Shift+X",
        "color: cyan; font-weight: bold;"
    );

    // 1. CREATE STATUS POPUP (Hidden by default)
    const statusBox = document.createElement('div');
    statusBox.id = 'malxgmn-status';
    statusBox.style.cssText = `
        position: fixed;
        top: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(-20px);
        padding: 12px 30px;
        border-radius: 50px;
        color: white;
        font-weight: 900;
        font-size: 14px;
        z-index: 2147483647;
        font-family: 'Segoe UI', Roboto, sans-serif;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        opacity: 0;
        pointer-events: none;
        letter-spacing: 2px;
        text-transform: uppercase;
    `;
    document.documentElement.appendChild(statusBox);

    function showNotification() {
        if (hideTimeout) clearTimeout(hideTimeout);
        
        statusBox.style.backgroundColor = isActive ? '#00c851' : '#ff4444';
        statusBox.innerText = isActive ? 'MALXGMN: ON' : 'MALXGMN: OFF';
        statusBox.style.opacity = '1';
        statusBox.style.transform = 'translateX(-50%) translateY(0)';
        
        hideTimeout = setTimeout(() => {
            statusBox.style.opacity = '0';
            statusBox.style.transform = 'translateX(-50%) translateY(-20px)';
        }, 2000);
    }

    // Find the current race input field
    function getRaceInput() {
        const mono = document.querySelector('input.font-mono');
        if (mono) return mono;
        
        const inputs = document.querySelectorAll('input[type="text"]');
        for (const inp of inputs) {
            const ph = (inp.placeholder || '').toLowerCase();
            if (ph.includes('type') || ph.includes('race') || ph.includes('above')) {
                return inp;
            }
        }
        return null;
    }

    // Extract target text from DOM
    function getFullText() {
        const charSpans = document.querySelectorAll('[data-char-index]');
        if (charSpans.length > 0) {
            let full = '';
            charSpans.forEach(s => full += s.textContent);
            return full;
        }
        
        // Fallback for older structures
        const oldSpans = document.querySelectorAll('.inputPanel span[unselectable="on"]');
        if (oldSpans.length > 0) {
            let full = '';
            oldSpans.forEach(s => full += s.innerText);
            return full;
        }
        return '';
    }

    // Force React to recognize the input change
    function setReactInputValue(input, value) {
        try {
            const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            nativeSetter.call(input, value);
            input.dispatchEvent(new Event('input', { bubbles: true }));
        } catch(e) {
            console.warn('[MALXGMN] setReactInputValue error:', e);
        }
    }

    // Toggle script (Ctrl+Shift+X)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && (e.key === 'X' || e.key === 'x' || e.code === 'KeyX')) {
            e.preventDefault();
            e.stopImmediatePropagation();

            isActive = !isActive;
            showNotification();

            if (isActive) {
                targetText = getFullText();
                charIndex = 0;
                
                if (!targetText) {
                    console.warn('[MALXGMN] Text not found! Make sure you are on the race page.');
                } else {
                    console.log(`%c[MALXGMN] Target: "${targetText.substring(0, 60)}..."`, 'color: lime;');
                }
            }
        }
    }, true);

    // Get true character index based on successfully typed chars
    function getSyncedCharIndex() {
        const charSpans = document.querySelectorAll('[data-char-index]');
        if (charSpans.length === 0) return null;

        let count = 0;
        for (const span of charSpans) {
            const cls = span.className || '';
            if (cls.includes('text-success') && !cls.includes('text-race-text-error')) {
                count = parseInt(span.getAttribute('data-char-index'), 10) + 1;
            } else {
                break;
            }
        }
        return count;
    }

    // Calculate current typing state
    function getExpectedInputState() {
        const greenCount = getSyncedCharIndex();
        if (greenCount === null || !targetText) return null;
        
        return {
            charIndex: greenCount,
            wordStart: targetText.lastIndexOf(' ', greenCount - 1) + 1,
        };
    }

    // Handle typing events
    document.addEventListener('keydown', function(e) {
        if (!isActive) return;

        const input = getRaceInput();
        if (!input || document.activeElement !== input) return;

        // Skip modifiers
        if (e.key.length > 1 || e.ctrlKey || e.altKey || e.metaKey) return;

        // Refresh text if it changes
        const currentFull = getFullText();
        if (currentFull && targetText !== currentFull) {
            targetText = currentFull;
        }

        if (!targetText) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        // Sync position from DOM
        const state = getExpectedInputState();
        if (state) {
            charIndex = state.charIndex;
        }

        if (charIndex < targetText.length) {
            const wordStart = targetText.lastIndexOf(' ', charIndex - 1) + 1;
            const newValue = targetText.substring(wordStart, charIndex + 1);
            setReactInputValue(input, newValue);
            charIndex++;
        }
    }, true);

    // Detect new race rounds
    let wasDisabled = true;
    setInterval(() => {
        if (!isActive) return;
        
        const input = getRaceInput();
        if (!input) return;

        if (input.disabled) {
            wasDisabled = true;
        } else if (wasDisabled) {
            // Input just enabled -> new race started
            charIndex = 0;
            const newText = getFullText();
            if (newText) targetText = newText;
            wasDisabled = false;
            console.log('%c[MALXGMN] New race detected, reset.', 'color: cyan;');
        }
    }, 300);

})();