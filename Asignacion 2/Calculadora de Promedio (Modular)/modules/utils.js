const Utils = {
    SCALES: {
        '0-5': { min: 0, max: 5, label: '0 - 5', decimals: 2 },
        '0-10': { min: 0, max: 10, label: '0 - 10', decimals: 1 },
        '0-100': { min: 0, max: 100, label: '0 - 100', decimals: 0 },
    },

    _LETTER_5: [
        { min: 4.5, letter: 'A', label: 'Sobresaliente', color: '#059669' },
        { min: 4.0, letter: 'B', label: 'Bueno', color: '#0d9488' },
        { min: 3.5, letter: 'C', label: 'Aceptable', color: '#d97706' },
        { min: 3.0, letter: 'D', label: 'Deficiente', color: '#ea580c' },
        { min: 0, letter: 'F', label: 'Reprobado', color: '#dc2626' },
    ],

    _LETTER_10: [
        { min: 9, letter: 'A+', label: 'Excepcional', color: '#059669' },
        { min: 8, letter: 'A', label: 'Sobresaliente', color: '#059669' },
        { min: 7, letter: 'B', label: 'Bueno', color: '#0d9488' },
        { min: 6, letter: 'C', label: 'Aceptable', color: '#d97706' },
        { min: 5, letter: 'D', label: 'Deficiente', color: '#ea580c' },
        { min: 0, letter: 'F', label: 'Reprobado', color: '#dc2626' },
    ],

    _LETTER_100: [
        { min: 90, letter: 'A', label: 'Sobresaliente', color: '#059669' },
        { min: 80, letter: 'B', label: 'Bueno', color: '#0d9488' },
        { min: 70, letter: 'C', label: 'Aceptable', color: '#d97706' },
        { min: 60, letter: 'D', label: 'Deficiente', color: '#ea580c' },
        { min: 0, letter: 'F', label: 'Reprobado', color: '#dc2626' },
    ],

    getLetterGrade(average, scale = '0-5') {
        const t = scale === '0-10' ? this._LETTER_10 : scale === '0-100' ? this._LETTER_100 : this._LETTER_5;
        return t.find(x => average >= x.min) || t[t.length - 1];
    },

    formatNumber(num, decimals = 2) { return num.toFixed(decimals); },

    clamp(value, min, max) { return Math.min(Math.max(value, min), max); },

    copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy');
        document.body.removeChild(ta);
        return Promise.resolve();
    },

    debounce(fn, delay = 300) {
        let t;
        return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), delay); };
    },

    getPerformanceLevel(average, maxGrade) {
        const r = average / maxGrade;
        if (r >= 0.9)  return { level: 'excellent', emoji: 'Excelente', color: '#059669' };
        if (r >= 0.75) return { level: 'good',      emoji: 'Bueno',     color: '#0d9488' };
        if (r >= 0.6)  return { level: 'average',   emoji: 'Aceptable', color: '#d97706' };
        if (r >= 0.5)  return { level: 'below',     emoji: 'Deficiente',color: '#ea580c' };
        return { level: 'failing', emoji: 'Reprobado', color: '#dc2626' };
    },

    calculateMinGradeNeeded(cSum, cWeight, target, total, max) {
        const rem = total - cWeight;
        if (rem <= 0) return null;
        return this.clamp((target * total - cSum) / rem, 0, max);
    },

    exportResult(average, scale, letterInfo, subjectName) {
        const max = this.SCALES[scale].max;
        const d = new Date().toLocaleDateString('es-ES', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
        const L = ['═══════════════════════════════', '   PROMEDIO PONDERADO', '═══════════════════════════════', ''];
        if (subjectName) L.push('Materia: ' + subjectName);
        L.push('Fecha: ' + d, 'Escala: ' + this.SCALES[scale].label, '');
        L.push('Promedio: ' + this.formatNumber(average, this.SCALES[scale].decimals) + ' / ' + max);
        L.push('Calificación: ' + letterInfo.letter + ' - ' + letterInfo.label, '');
        L.push('═══════════════════════════════');
        return L.join('\n');
    },
};
