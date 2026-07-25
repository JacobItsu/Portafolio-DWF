const Validation = {
    validateGrade(value, scale = '0-5') {
        const { min, max } = Utils.SCALES[scale];
        const n = parseFloat(value);
        if (isNaN(n)) return { valid: false, error: 'Ingresa un número válido' };
        if (n < min)   return { valid: false, error: 'La nota mínima es ' + min };
        if (n > max)   return { valid: false, error: 'La nota máxima es ' + max };
        return { valid: true, value: n };
    },

    validateWeight(value) {
        const n = parseFloat(value);
        if (isNaN(n)) return { valid: false, error: 'Ingresa un peso válido' };
        if (n < 0)    return { valid: false, error: 'El peso no puede ser negativo' };
        if (n > 100)  return { valid: false, error: 'El peso máximo es 100%' };
        return { valid: true, value: n };
    },

    validateRows(rows, scale = '0-5') {
        const errors = [];
        let totalWeight = 0, hasEmpty = false;

        rows.forEach((row, i) => {
            const gi = row.querySelector('.grade-input');
            const wi = row.querySelector('.weight-input');
            const gv = gi.value.trim();
            const wv = wi.value.trim();

            gi.classList.remove('input-error');
            wi.classList.remove('input-error');

            if (!gv || !wv) {
                hasEmpty = true;
                if (!gv) gi.classList.add('input-error');
                if (!wv) wi.classList.add('input-error');
                return;
            }

            const gr = this.validateGrade(gv, scale);
            const wr = this.validateWeight(wv);

            if (!gr.valid) { errors.push('Fila ' + (i+1) + ': ' + gr.error); gi.classList.add('input-error'); }
            if (!wr.valid) { errors.push('Fila ' + (i+1) + ': ' + wr.error); wi.classList.add('input-error'); }
            if (gr.valid && wr.valid) totalWeight += wr.value;
        });

        if (hasEmpty && !errors.length) return { valid: false, errors: ['Completa todas las notas y pesos'], totalWeight };
        if (errors.length)               return { valid: false, errors, totalWeight };
        if (totalWeight === 0)           return { valid: false, errors: ['El peso total no puede ser 0'], totalWeight };
        return { valid: true, errors: [], totalWeight };
    },
};
