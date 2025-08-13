document.addEventListener('DOMContentLoaded', function() {
    // Render formula with KaTeX
    renderMathInElement(document.getElementById('formula'), {
        delimiters: [
            {left: "$", right: "$", display: false}
        ]
    });
    
    document.getElementById('formula').innerHTML = '\\[P(A|B) = \\frac{P(B|A) \\times P(A)}{P(B)}\\]';
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Update icon
        if (document.body.classList.contains('dark-mode')) {
            darkModeToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>';
        } else {
            darkModeToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
        }
    });
    
    // Share functionality
    const shareButton = document.getElementById('share-button');
    const shareModal = document.getElementById('share-modal');
    const closeShare = document.getElementById('close-share');
    
    shareButton.addEventListener('click', () => {
        shareModal.classList.remove('hidden');
    });
    
    closeShare.addEventListener('click', () => {
        shareModal.classList.add('hidden');
    });
    
    // Close modal when clicking outside
    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            shareModal.classList.add('hidden');
        }
    });
    
    // Medical diagnosis calculator
    const calculateBtn = document.getElementById('calculate-btn');
    const calculationResult = document.getElementById('calculation-result');
    
    calculateBtn.addEventListener('click', () => {
        // Values from our example
        const prevalence = 0.01; // 1% of population has disease
        const sensitivity = 0.90; // 90% true positive rate
        const specificity = 0.95; // 95% true negative rate
        
        // Bayes' Theorem calculation
        const falsePositiveRate = 1 - specificity;
        const numerator = sensitivity * prevalence;
        const denominator = (sensitivity * prevalence) + (falsePositiveRate * (1 - prevalence));
        const posteriorProbability = (numerator / denominator) * 100;
        
        // Display the result
        calculationResult.innerHTML = `
            <div class="bg-blue-100 p-3 rounded-md">
                <p class="font-medium">Result: ${posteriorProbability.toFixed(1)}%</p>
                <p class="mt-1 text-xs">Even with a positive test, there's only about a ${posteriorProbability.toFixed(1)}% chance you have the disease.</p>
                <p class="mt-2 text-xs font-medium">Why so low?</p>
                <p class="text-xs">Because the disease is rare (1% prevalence). Most positive results are false positives among the 99% of healthy people.</p>
            </div>
        `;
        calculationResult.classList.remove('hidden');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Initialize KaTeX auto-render
    renderMathInElement(document.body, {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ]
    });
});
