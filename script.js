
    const body = document.body;
    const colorButton = document.getElementById('color-button');
    const colorDisplay = document.getElementById('color-display');

    
    colorButton.addEventListener('click', () => {
        const newColor = '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
        // ------------------------------------------

        // Apply the new color to the page background
        body.style.backgroundColor = newColor;

        // Update the display text
        colorDisplay.textContent = `Current Color: ${newColor}`;
    });

    // Set initial color display
    colorDisplay.textContent = 'Current Color: #FFFFFF (White)';
 