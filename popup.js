document.addEventListener('DOMContentLoaded', () => {
    const cgpaInput = document.getElementById('cgpa-input');
    const percentageInput = document.getElementById('percentage-input');
    const scaleSelect = document.getElementById('scale-select');
    const customScaleContainer = document.getElementById('custom-scale-container');
    const customScaleInput = document.getElementById('custom-scale-input');
    const finalResult = document.getElementById('final-result');
    const unitLabel = document.getElementById('unit-label');
    const formulaHint = document.getElementById('formula-hint');
    const themeToggle = document.getElementById('theme-toggle');

    // State
    let currentScale = 10;
    let isEditingCGPA = true;

    // Load saved theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.remove('dark-mode');
    }

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });

    // Handle Scale Change
    scaleSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val === 'custom') {
            customScaleContainer.classList.remove('hidden');
            currentScale = parseFloat(customScaleInput.value) || 10;
        } else {
            customScaleContainer.classList.add('hidden');
            currentScale = parseFloat(val);
        }
        updateCalculations();
    });

    customScaleInput.addEventListener('input', () => {
        currentScale = parseFloat(customScaleInput.value) || 10;
        updateCalculations();
    });

    // Bidirectional Listeners
    cgpaInput.addEventListener('input', () => {
        isEditingCGPA = true;
        updateCalculations();
    });

    percentageInput.addEventListener('input', () => {
        isEditingCGPA = false;
        updateCalculations();
    });

    function updateCalculations() {
        if (isEditingCGPA) {
            const cgpa = parseFloat(cgpaInput.value);
            if (isNaN(cgpa) || cgpa === 0) {
                clearResults();
                return;
            }
            
            let percentage;
            let formulaText;

            if (scaleSelect.value === '10') {
                percentage = cgpa * 9.5;
                formulaText = `Formula: CGPA × 9.5`;
            } else {
                percentage = (cgpa / currentScale) * 100;
                formulaText = `Formula: (CGPA / ${currentScale}) × 100`;
            }

            percentage = Math.min(Math.max(percentage, 0), 100);
            percentageInput.value = percentage.toFixed(2);
            
            finalResult.textContent = percentage.toFixed(2);
            unitLabel.textContent = '%';
            formulaHint.textContent = formulaText;
        } else {
            const percentage = parseFloat(percentageInput.value);
            if (isNaN(percentage) || percentage === 0) {
                clearResults();
                return;
            }

            let cgpa;
            let formulaText;

            if (scaleSelect.value === '10') {
                cgpa = percentage / 9.5;
                formulaText = `Formula: Percentage / 9.5`;
            } else {
                cgpa = (percentage / 100) * currentScale;
                formulaText = `Formula: (Percentage / 100) × ${currentScale}`;
            }

            cgpa = Math.min(Math.max(cgpa, 0), currentScale);
            cgpaInput.value = cgpa.toFixed(2);

            finalResult.textContent = cgpa.toFixed(2);
            unitLabel.textContent = 'CGPA';
            formulaHint.textContent = formulaText;
        }
        
        // Add subtle animation to result
        finalResult.style.animation = 'none';
        finalResult.offsetHeight; // trigger reflow
        finalResult.style.animation = 'pulse 0.4s ease-out';
    }

    function clearResults() {
        finalResult.textContent = '---';
        unitLabel.textContent = '';
        formulaHint.textContent = 'Result will appear as you type.';
        if (isEditingCGPA) percentageInput.value = '';
        else cgpaInput.value = '';
    }

    // Add pulse animation to CSS dynamically or it's already in styles if I added it
    // I'll add it to the styles via another tool call if needed.
});
