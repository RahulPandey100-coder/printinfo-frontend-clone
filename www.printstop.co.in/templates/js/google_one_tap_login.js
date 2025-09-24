class GoogleOneTapManager {
    constructor({
        clientId,
        cooldownMinutes = 60,
        callback
    }) {
        this.clientId = clientId;
        this.cooldownMs = cooldownMinutes * 60 * 1000;
        this.callback = callback;
        this.storageKey = 'google_one_tap_last_shown';
        this.sdkLoaded = false;
    }

    _now() {
        return Date.now();
    }

    _getLastShownTime() {
        const last = localStorage.getItem(this.storageKey);
        return last ? parseInt(last, 10) : 0;
    }

    _setLastShownTime() {
        localStorage.setItem(this.storageKey, this._now().toString());
    }

    shouldShow() {
        const lastShown = this._getLastShownTime();
        return this._now() - lastShown > this.cooldownMs;
    }

    loadSdk() {
        return new Promise((resolve, reject) => {
            if (window.google && window.google.accounts && window.google.accounts.id) {
                //console.log('[GoogleOneTapManager] Google SDK already loaded.');
                return resolve();
            }

            const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
            if (existingScript) {
                existingScript.addEventListener('load', resolve);
                existingScript.addEventListener('error', reject);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = () => {
                //console.log('[GoogleOneTapManager] Google SDK loaded.');
                resolve();
            };
            script.onerror = () => {
                console.error('[GoogleOneTapManager] Failed to load Google SDK.');
                reject();
            };
            document.head.appendChild(script);
        });
    }

    async show() {
        try {
            if (!this.shouldShow()) {
                //console.log('[GoogleOneTapManager] Cooldown active, not showing One Tap.');
                return;
            }
            await this.loadSdk();

            google.accounts.id.initialize({
                client_id: this.clientId,
                callback: this.callback,
            });

            google.accounts.id.prompt();
            this._setLastShownTime();
            //console.log('[GoogleOneTapManager] One Tap shown.');
        } catch (error) {
            console.error('[GoogleOneTapManager] Cannot show One Tap:', error);
        }
    }
    resetCooldown() {
        localStorage.removeItem(this.storageKey);
        //console.log('[GoogleOneTapManager] Cooldown reset.');
    }
}
const oneTap = new GoogleOneTapManager({
    clientId: GOOGLE_LOGIN_CLIENT_ID,
    cooldownMinutes: 60, // Minutes
    callback: handleCredentialResponse,
});

// Call show() anytime safely
oneTap.show();

function handleCredentialResponse(response) {
    jQuery.ajax({
        url: SITE_URL + 'user_registration.php',
        data: "state=google_one_tap_login&credential=" + response.credential,
        success: function(resp) {
            if (resp == 'fail') {
                $.bootstrapGrowl("No data found", {
                    type: 'danger'
                });
            } else {
                location.reload();
            }
        }
    });
}