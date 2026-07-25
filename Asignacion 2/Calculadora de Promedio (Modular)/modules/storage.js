const Storage = {
    _H: 'calc_history',
    _T: 'calc_theme',
    _S: 'calc_scale',
    _MAX: 10,

    getHistory() {
        try { const d = localStorage.getItem(this._H); return d ? JSON.parse(d) : []; } catch { return []; }
    },

    saveToHistory(entry) {
        const h = this.getHistory();
        entry.id = Date.now();
        entry.timestamp = new Date().toISOString();
        h.unshift(entry);
        if (h.length > this._MAX) h.length = this._MAX;
        localStorage.setItem(this._H, JSON.stringify(h));
        return h;
    },

    clearHistory() { localStorage.removeItem(this._H); return []; },

    getTheme() { return localStorage.getItem(this._T) || 'dark'; },
    setTheme(t) { localStorage.setItem(this._T, t); },

    getSavedScale() { return localStorage.getItem(this._S) || '0-5'; },
    setSavedScale(s) { localStorage.setItem(this._S, s); },
};
