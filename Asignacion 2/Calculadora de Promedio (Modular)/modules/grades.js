const Grades = {
    _ICON: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',

    _rowHTML(scale = '0-5') {
        const max = Utils.SCALES[scale].max;
        return '<input type="text" class="subject-input" placeholder="Materia (opcional)" maxlength="40">' +
               '<input type="number" step="0.01" min="0" max="' + max + '" class="grade-input" placeholder="0.00" required>' +
               '<input type="number" step="0.01" min="0" max="100" class="weight-input" placeholder="20" required>' +
               '<button type="button" class="remove-btn" title="Eliminar fila">' + this._ICON + '</button>';
    },

    createGradeRow(container, scale = '0-5') {
        const row = document.createElement('div');
        row.className = 'grade-row';
        row.innerHTML = this._rowHTML(scale);
        container.appendChild(row);
        this.attachRemoveListener(row, container);
        this.attachInputListeners(row);
        return row;
    },

    attachRemoveListener(row, container) {
        row.querySelector('.remove-btn').addEventListener('click', () => {
            if (container.querySelectorAll('.grade-row').length <= 1) return;
            row.classList.add('removing');
            row.addEventListener('animationend', () => row.remove(), { once: true });
        });
    },

    attachInputListeners(row) {
        row.querySelectorAll('input').forEach(inp => {
            inp.addEventListener('focus', () => row.classList.add('focused'));
            inp.addEventListener('blur',  () => row.classList.remove('focused'));
        });
    },

    getAllRows(c)    { return Array.from(c.querySelectorAll('.grade-row')); },

    clearAllRows(c)  {
        this.getAllRows(c).forEach((row, i) => {
            if (i < this.getAllRows(c).length - 1) {
                row.classList.add('removing');
                row.addEventListener('animationend', () => row.remove(), { once: true });
            } else {
                row.querySelectorAll('input').forEach(inp => inp.value = '');
            }
        });
    },

    updateScaleInputs(c, scale) {
        const max = Utils.SCALES[scale].max;
        c.querySelectorAll('.grade-input').forEach(inp => {
            inp.max = max;
            inp.placeholder = scale === '0-5' ? '0.00' : scale === '0-10' ? '0.0' : '0';
        });
    },
};
