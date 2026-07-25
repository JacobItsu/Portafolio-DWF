const form = document.getElementById('calc-form');
const container = document.getElementById('grades-container');
const addBtn = document.getElementById('add-btn');
const resultBox = document.getElementById('result');
const averageValue = document.getElementById('average-value');
const errorMsg = document.getElementById('error-msg');
const weightFill = document.getElementById('weight-fill');
const weightText = document.getElementById('weight-text');
const resultBar = document.getElementById('result-bar');

function getRowHTML() {
    return `
        <input type="number" step="0.01" min="0" max="5" class="grade-input" placeholder="0.00" required>
        <input type="number" step="0.01" min="0" max="100" class="weight-input" placeholder="0" required>
        <button type="button" class="remove-btn" title="Eliminar fila">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
    `;
}

function attachRemoveListener(row) {
    const removeBtn = row.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
        if (document.querySelectorAll('.grade-row').length <= 1) return;
        row.classList.add('removing');
        row.addEventListener('animationend', () => {
            row.remove();
            hideResults();
            updateWeightIndicator();
        });
    });
}

document.querySelectorAll('.grade-row').forEach(attachRemoveListener);

addBtn.addEventListener('click', () => {
    const row = document.createElement('div');
    row.className = 'grade-row';
    row.innerHTML = getRowHTML();
    attachRemoveListener(row);
    container.appendChild(row);
    row.querySelector('.grade-input').focus();
    updateWeightIndicator();
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const rows = document.querySelectorAll('.grade-row');
    let totalWeightedSum = 0;
    let totalWeight = 0;

    rows.forEach(row => {
        const grade = parseFloat(row.querySelector('.grade-input').value);
        const weight = parseFloat(row.querySelector('.weight-input').value);

        if (!isNaN(grade) && !isNaN(weight)) {
            totalWeightedSum += grade * weight;
            totalWeight += weight;
        }
    });

    if (totalWeight > 0) {
        const average = totalWeightedSum / totalWeight;
        averageValue.textContent = average.toFixed(2);
        resultBox.style.display = 'block';
        errorMsg.style.display = 'none';
        requestAnimationFrame(() => {
            resultBar.style.width = `${(average / 5) * 100}%`;
        });
    } else {
        resultBox.style.display = 'none';
        errorMsg.style.display = 'flex';
        resultBar.style.width = '0%';
    }
});

function hideResults() {
    resultBox.style.display = 'none';
    errorMsg.style.display = 'none';
    resultBar.style.width = '0%';
}

function updateWeightIndicator() {
    let total = 0;
    document.querySelectorAll('.weight-input').forEach(input => {
        const val = parseFloat(input.value);
        if (!isNaN(val)) total += val;
    });

    const pct = Math.min(total, 100);
    weightFill.style.width = `${pct}%`;
    weightFill.classList.toggle('over', total > 100);
    weightText.textContent = `${total}% de 100%`;
    weightText.classList.toggle('over', total > 100);
}

container.addEventListener('input', () => {
    hideResults();
    updateWeightIndicator();
});

updateWeightIndicator();
