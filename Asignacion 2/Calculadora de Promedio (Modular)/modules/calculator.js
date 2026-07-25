const Calculator = {
    calculateWeightedAverage(rows, scale = '0-5') {
        const max = Utils.SCALES[scale].max;
        let totalWeightedSum = 0, totalWeight = 0;
        const details = [];

        rows.forEach(row => {
            const grade   = parseFloat(row.querySelector('.grade-input').value);
            const weight  = parseFloat(row.querySelector('.weight-input').value);
            const subject = row.querySelector('.subject-input')?.value.trim() || '';

            if (!isNaN(grade) && !isNaN(weight) && weight > 0) {
                totalWeightedSum += grade * weight;
                totalWeight += weight;
                details.push({ subject: subject || 'Nota ' + (details.length + 1), grade, weight, weightedValue: grade * weight });
            }
        });

        if (totalWeight === 0) return null;

        const average = totalWeightedSum / totalWeight;
        return {
            average,
            averageFormatted: Utils.formatNumber(average, Utils.SCALES[scale].decimals),
            totalWeight,
            totalWeightedSum,
            letterInfo:  Utils.getLetterGrade(average, scale),
            performance: Utils.getPerformanceLevel(average, max),
            details,
            scale,
            maxGrade: max,
        };
    },

    calculateMinNeeded(rows, scale, targetGrade) {
        let cSum = 0, cWeight = 0, total = 0;

        rows.forEach(row => {
            const g = parseFloat(row.querySelector('.grade-input').value);
            const w = parseFloat(row.querySelector('.weight-input').value);
            if (!isNaN(g) && !isNaN(w) && w > 0) { cSum += g * w; cWeight += w; }
            if (!isNaN(w)) total += w;
        });

        const minGrade = Utils.calculateMinGradeNeeded(cSum, cWeight, targetGrade, total, Utils.SCALES[scale].max);
        return { minGrade, remainingWeight: total - cWeight, currentWeight: cWeight, totalWeight: total };
    },

    buildHistoryEntry(result, subjectName) {
        return {
            average: result.average,
            averageFormatted: result.averageFormatted,
            letter: result.letterInfo.letter,
            letterLabel: result.letterInfo.label,
            performance: result.performance.emoji,
            scale: result.scale,
            subject: subjectName || 'Sin materia',
            detailsCount: result.details.length,
        };
    },
};
