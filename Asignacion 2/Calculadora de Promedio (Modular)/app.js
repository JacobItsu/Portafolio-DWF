const App = {
    _scale: null,

    init() {
        const D = UI.cacheDOMElements();
        this._scale = Storage.getSavedScale();
        UI.applyTheme(Storage.getTheme());
        UI.updateScaleTabs(this._scale);

        document.querySelectorAll('.grade-row').forEach(row => {
            Grades.attachRemoveListener(row, D.container);
            Grades.attachInputListeners(row);
        });

        this._bindEvents(D);
        this._updateWeight(D);
        UI.renderHistory(Storage.getHistory());
    },

    _bindEvents(D) {
        D.addBtn.addEventListener('click', () => {
            const row = Grades.createGradeRow(D.container, this._scale);
            row.querySelector('.subject-input').focus();
            this._updateWeight(D);
        });

        D.form.addEventListener('submit', e => { e.preventDefault(); this._calculate(D); });

        D.container.addEventListener('input', Utils.debounce(() => {
            UI.hideResults();
            UI.resetMinGradeResult();
            this._updateWeight(D);
        }, 150));

        D.scaleTabs.addEventListener('click', e => {
            const tab = e.target.closest('.scale-tab');
            if (!tab) return;
            this._scale = tab.dataset.scale;
            Storage.setSavedScale(this._scale);
            UI.updateScaleTabs(this._scale);
            Grades.updateScaleInputs(D.container, this._scale);
            this._updateTargetPlaceholder(D);
            UI.hideResults();
            UI.resetMinGradeResult();
            this._updateWeight(D);
        });

        D.copyBtn.addEventListener('click', () => {
            const r = UI.getLastResult();
            if (!r) return;
            Utils.copyToClipboard(r.averageFormatted + ' / ' + r.maxGrade + ' \u2014 ' + r.letterInfo.letter + ' (' + r.letterInfo.label + ')')
                .then(() => this._toast('Copiado al portapapeles'));
        });

        D.exportBtn.addEventListener('click', () => {
            const r = UI.getLastResult();
            if (!r) return;
            const s = D.container.querySelector('.subject-input')?.value.trim() || '';
            Utils.copyToClipboard(Utils.exportResult(r.average, r.scale, r.letterInfo, s))
                .then(() => this._toast('Resultado copiado para compartir'));
        });

        D.historyToggle.addEventListener('click', () => UI.toggleHistoryPanel());
        D.clearHistoryBtn.addEventListener('click', () => { UI.renderHistory(Storage.clearHistory()); this._toast('Historial limpiado'); });

        D.themeToggle.addEventListener('click', () => {
            const t = document.body.classList.contains('light-mode') ? 'dark' : 'light';
            Storage.setTheme(t);
            UI.applyTheme(t);
        });

        if (D.clearBtn) {
            D.clearBtn.addEventListener('click', () => {
                Grades.clearAllRows(D.container);
                setTimeout(() => { UI.hideResults(); UI.resetMinGradeResult(); this._updateWeight(D); }, 300);
            });
        }

        D.calcMinBtn.addEventListener('click', () => this._calcMin(D));
        D.targetGradeInp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this._calcMin(D); } });
        document.addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'Enter') { e.preventDefault(); this._calculate(D); } });
    },

    _calculate(D) {
        const rows = Grades.getAllRows(D.container);
        const v = Validation.validateRows(rows, this._scale);
        if (!v.valid) { UI.showError(v.errors); return; }

        UI.hideError();
        const result = Calculator.calculateWeightedAverage(rows, this._scale);
        if (result) {
            UI.setLastResult(result);
            UI.showResult(result);
            const s = D.container.querySelector('.subject-input')?.value.trim() || '';
            UI.renderHistory(Storage.saveToHistory(Calculator.buildHistoryEntry(result, s)));
        } else {
            UI.showError(['Ingresa al menos una nota válida']);
        }
    },

    _calcMin(D) {
        const t = parseFloat(D.targetGradeInp.value);
        if (isNaN(t) || t < 0) { this._toast('Ingresa una nota objetivo válida'); return; }
        const max = Utils.SCALES[this._scale].max;
        if (t > max) { this._toast('La nota objetivo no puede ser mayor a ' + max); return; }
        UI.showMinGradeResult(Calculator.calculateMinNeeded(Grades.getAllRows(D.container), this._scale, t), this._scale);
    },

    _updateWeight(D) {
        let total = 0;
        D.container.querySelectorAll('.weight-input').forEach(inp => {
            const v = parseFloat(inp.value);
            if (!isNaN(v)) total += v;
        });
        UI.updateWeightIndicator(total);
    },

    _updateTargetPlaceholder(D) {
        const max = Utils.SCALES[this._scale].max;
        D.targetGradeInp.max = max;
        D.targetGradeInp.placeholder = max;
    },

    _toast(msg) {
        let t = document.getElementById('toast');
        if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(t._t);
        t._t = setTimeout(() => t.classList.remove('show'), 2500);
    },
};

document.addEventListener('DOMContentLoaded', () => App.init());
