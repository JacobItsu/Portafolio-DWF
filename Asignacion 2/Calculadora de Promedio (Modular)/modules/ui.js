const UI = {
    DOM: {},

    cacheDOMElements() {
        const D = this.DOM;
        D.form            = document.getElementById('calc-form');
        D.container       = document.getElementById('grades-container');
        D.addBtn          = document.getElementById('add-btn');
        D.clearBtn        = document.getElementById('clear-btn');
        D.resultBox       = document.getElementById('result');
        D.averageValue    = document.getElementById('average-value');
        D.letterGrade     = document.getElementById('letter-grade');
        D.letterLabel     = document.getElementById('letter-label');
        D.errorMsg        = document.getElementById('error-msg');
        D.errorText       = document.getElementById('error-text');
        D.weightFill      = document.getElementById('weight-fill');
        D.weightText      = document.getElementById('weight-text');
        D.resultBar       = document.getElementById('result-bar');
        D.scaleTabs       = document.getElementById('scale-tabs');
        D.copyBtn         = document.getElementById('copy-btn');
        D.exportBtn       = document.getElementById('export-btn');
        D.historyPanel    = document.getElementById('history-panel');
        D.historyList     = document.getElementById('history-list');
        D.historyToggle   = document.getElementById('history-toggle');
        D.clearHistoryBtn = document.getElementById('clear-history-btn');
        D.themeToggle     = document.getElementById('theme-toggle');
        D.targetGradeInp  = document.getElementById('target-grade');
        D.calcMinBtn      = document.getElementById('calc-min-btn');
        D.minGradeResult  = document.getElementById('min-grade-result');
        D.minGradeValue   = document.getElementById('min-grade-value');
        D.minGradeInfo    = document.getElementById('min-grade-info');
        return D;
    },

    updateWeightIndicator(total) {
        const D = this.DOM;
        const pct = Math.min(total, 100);
        D.weightFill.style.width = pct + '%';
        const over = total > 100, exact = total === 100;
        D.weightFill.classList.toggle('over', over);
        D.weightFill.classList.toggle('exact', exact);
        D.weightText.textContent = total + '% de 100%';
        D.weightText.classList.toggle('over', over);
        D.weightText.classList.toggle('exact', exact);
        if (exact) D.weightText.textContent += ' \u2713';
    },

    showResult(result) {
        const D = this.DOM, { letterInfo: L, performance: P, maxGrade: M, average: A } = result;
        D.averageValue.textContent = result.averageFormatted;
        D.letterGrade.textContent = L.letter;
        D.letterGrade.style.background = L.color;
        D.letterGrade.style.color = '#fff';
        D.letterLabel.textContent = L.label + ' (' + P.emoji + ')';
        D.resultBox.className = 'result-box visible';
        D.resultBox.style.display = 'block';
        D.errorMsg.style.display = 'none';
        requestAnimationFrame(() => {
            D.resultBar.style.width = ((A / M) * 100) + '%';
            D.resultBar.style.background = 'linear-gradient(90deg, ' + L.color + ', ' + L.color + 'dd)';
        });
        D.copyBtn.style.display = 'flex';
        D.exportBtn.style.display = 'flex';
    },

    hideResults() {
        const D = this.DOM;
        D.resultBox.style.display = 'none';
        D.errorMsg.style.display = 'none';
        D.resultBar.style.width = '0%';
        D.copyBtn.style.display = 'none';
        D.exportBtn.style.display = 'none';
    },

    showError(errors) {
        const D = this.DOM;
        D.errorText.textContent = errors[0];
        D.errorMsg.style.display = 'flex';
        D.errorMsg.classList.remove('shake');
        void D.errorMsg.offsetWidth;
        D.errorMsg.classList.add('shake');
        D.resultBox.style.display = 'none';
        D.resultBar.style.width = '0%';
    },

    hideError() { this.DOM.errorMsg.style.display = 'none'; },

    updateScaleTabs(scale) {
        this.DOM.scaleTabs.querySelectorAll('.scale-tab').forEach(t =>
            t.classList.toggle('active', t.dataset.scale === scale));
    },

    _esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; },
    _lColor(l) { return { 'A+':'#059669','A':'#059669','B':'#0d9488','C':'#d97706','D':'#ea580c','F':'#dc2626' }[l] || '#64748b'; },

    renderHistory(history) {
        const D = this.DOM;
        if (!history || !history.length) {
            D.historyList.innerHTML = '<p class="history-empty">No hay cálculos guardados</p>';
            D.clearHistoryBtn.style.display = 'none';
            return;
        }
        D.clearHistoryBtn.style.display = 'flex';
        D.historyList.innerHTML = history.map(e => {
            const dt = new Date(e.timestamp);
            const ds = dt.toLocaleDateString('es-ES', { day:'2-digit', month:'2-digit' });
            const ts = dt.toLocaleTimeString('es-ES', { hour:'2-digit', minute:'2-digit' });
            const mx = (Utils.SCALES[e.scale] || Utils.SCALES['0-5']).max;
            return '<div class="history-item" data-id="'+e.id+'">' +
                '<div class="history-item-header">' +
                    '<span class="history-subject">'+this._esc(e.subject)+'</span>' +
                    '<span class="history-letter" style="background:'+this._lColor(e.letter)+'">'+e.letter+'</span>' +
                '</div>' +
                '<div class="history-item-body">' +
                    '<span class="history-average">'+e.averageFormatted+' / '+mx+'</span>' +
                    '<span class="history-meta">'+ds+' '+ts+'</span>' +
                '</div></div>';
        }).join('');
    },

    applyTheme(theme) {
        document.body.classList.toggle('light-mode', theme === 'light');
        const icon = this.DOM.themeToggle.querySelector('svg');
        icon.innerHTML = theme === 'light'
            ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
            : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    },

    showMinGradeResult(data, scale) {
        const D = this.DOM, { minGrade, remainingWeight } = data;
        const { max, decimals } = Utils.SCALES[scale];
        if (minGrade === null) {
            D.minGradeResult.style.display = 'block';
            D.minGradeValue.textContent = '\u2014';
            D.minGradeInfo.textContent = 'Ya se completaron todos los pesos';
            return;
        }
        const f = Utils.formatNumber(minGrade, decimals);
        D.minGradeResult.style.display = 'block';
        D.minGradeValue.textContent = f;
        D.minGradeValue.style.color = minGrade <= max ? '#059669' : '#dc2626';
        D.minGradeInfo.textContent = 'Necesitas ' + f + ' en el ' + Utils.formatNumber(remainingWeight, 0) + '% restante';
    },

    resetMinGradeResult() { this.DOM.minGradeResult.style.display = 'none'; },
    toggleHistoryPanel()  { this.DOM.historyPanel.classList.toggle('expanded'); },

    _lastResult: null,
    setLastResult(r) { this._lastResult = r; },
    getLastResult()  { return this._lastResult; },
};
