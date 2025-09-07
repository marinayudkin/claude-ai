// Recipe Template Generator JavaScript

// Add ingredient input field
function addIngredient() {
    const container = document.getElementById('ingredientsList');
    const div = document.createElement('div');
    div.className = 'ingredient-input';
    div.innerHTML = `
        <input type="text" placeholder="e.g., 1 cup gluten-free flour">
        <button type="button" class="remove-btn" onclick="removeIngredient(this)">Remove</button>
    `;
    container.appendChild(div);
}

// Remove ingredient input field
function removeIngredient(btn) {
    const ingredientInputs = document.querySelectorAll('.ingredient-input');
    if (ingredientInputs.length > 1) {
        btn.parentElement.remove();
    }
}

// Add instruction input field
function addInstruction() {
    const container = document.getElementById('instructionsList');
    const div = document.createElement('div');
    div.className = 'instruction-input';
    div.innerHTML = `
        <textarea placeholder="Next step..."></textarea>
        <button type="button" class="remove-btn" onclick="removeInstruction(this)">Remove</button>
    `;
    container.appendChild(div);
}

// Remove instruction input field
function removeInstruction(btn) {
    const instructionInputs = document.querySelectorAll('.instruction-input');
    if (instructionInputs.length > 1) {
        btn.parentElement.remove();
    }
}

// Generate recipe preview
function generateRecipe() {
    // Get basic recipe information
    const title = document.getElementById('recipeTitle').value || 'Your Recipe Title';
    const description = document.getElementById('recipeDescription').value || 'Your recipe description will appear here...';
    const prepTime = document.getElementById('prepTime').value || '--';
    const cookTime = document.getElementById('cookTime').value || '--';
    const servings = document.getElementById('servings').value || '--';
    const difficulty = document.getElementById('difficulty').value || '--';
    
    // Update preview with basic info
    document.getElementById('previewTitle').textContent = title;
    document.getElementById('previewDescription').textContent = description;
    document.getElementById('previewPrepTime').textContent = prepTime !== '--' ? prepTime + ' min' : '-- min';
    document.getElementById('previewCookTime').textContent = cookTime !== '--' ? cookTime + ' min' : '-- min';
    document.getElementById('previewServings').textContent = servings;
    document.getElementById('previewDifficulty').textContent = difficulty;
    
    // Calculate and display total time
    const totalTime = (parseInt(prepTime) || 0) + (parseInt(cookTime) || 0);
    document.getElementById('previewTotalTime').textContent = totalTime > 0 ? totalTime + ' min' : '-- min';
    
    // Update ingredients
    updatePreviewIngredients();
    
    // Update instructions
    updatePreviewInstructions();
    
    // Update tags
    updatePreviewTags();
}

// Update preview ingredients
function updatePreviewIngredients() {
    const ingredients = Array.from(document.querySelectorAll('.ingredient-input input'))
        .map(input => input.value.trim())
        .filter(value => value !== '');
    
    const ingredientsList = document.getElementById('previewIngredients');
    if (ingredients.length > 0) {
        ingredientsList.innerHTML = ingredients.map(ingredient => `<li>${ingredient}</li>`).join('');
    } else {
        ingredientsList.innerHTML = '<li>Add ingredients using the form...</li>';
    }
}

// Update preview instructions
function updatePreviewInstructions() {
    const instructions = Array.from(document.querySelectorAll('.instruction-input textarea'))
        .map(textarea => textarea.value.trim())
        .filter(value => value !== '');
    
    const instructionsList = document.getElementById('previewInstructions');
    if (instructions.length > 0) {
        instructionsList.innerHTML = instructions.map(instruction => `<li>${instruction}</li>`).join('');
    } else {
        instructionsList.innerHTML = '<li>Add instructions using the form...</li>';
    }
}

// Update preview tags
function updatePreviewTags() {
    const tagsInput = document.getElementById('recipeTags').value;
    const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
    
    const tagsContainer = document.getElementById('previewTags');
    if (tags.length > 0) {
        tagsContainer.innerHTML = tags.map(tag => `<span class="recipe-tag">${tag}</span>`).join('');
    } else {
        tagsContainer.innerHTML = '<span class="recipe-tag">sample-tag</span>';
    }
}

// Export recipe as HTML file
function exportHTML() {
    const recipeHTML = document.getElementById('recipePreview').outerHTML;
    const recipeTitle = document.getElementById('previewTitle').textContent;
    
    const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${recipeTitle} | GlutenFree Kitchen</title>
    <style>
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: #333; 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 20px; 
        }
        .recipe-title { 
            font-size: 2.5rem; 
            color: #8B4513; 
            margin-bottom: 1rem; 
            font-weight: bold; 
        }
        .recipe-description { 
            font-size: 1.1rem; 
            color: #666; 
            margin-bottom: 2rem; 
            line-height: 1.6; 
        }
        .recipe-image-placeholder { 
            width: 100%; 
            height: 300px; 
            background: linear-gradient(135deg, #fff8e7 0%, #f4e4bc 100%); 
            border-radius: 15px; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            margin-bottom: 2rem; 
            color: #8B4513; 
            font-weight: bold; 
            border: 2px dashed #8B4513; 
        }
        .recipe-meta-info { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); 
            gap: 1rem; 
            margin-bottom: 2rem; 
        }
        .meta-item { 
            background: #f8f9fa; 
            padding: 1rem; 
            border-radius: 10px; 
            text-align: center; 
        }
        .meta-label { 
            font-size: 0.9rem; 
            color: #666; 
            text-transform: uppercase; 
            letter-spacing: 0.5px; 
            margin-bottom: 0.5rem; 
        }
        .meta-value { 
            font-size: 1.2rem; 
            font-weight: bold; 
            color: #8B4513; 
        }
        .section-title { 
            font-size: 1.5rem; 
            color: #8B4513; 
            margin-bottom: 1rem; 
            font-weight: bold; 
            border-bottom: 2px solid #f0f0f0; 
            padding-bottom: 0.5rem; 
        }
        .ingredients-list { 
            list-style: none; 
            padding: 0; 
        }
        .ingredients-list li { 
            padding: 0.5rem 0; 
            border-bottom: 1px solid #f0f0f0; 
            display: flex; 
            align-items: center; 
        }
        .ingredients-list li:before { 
            content: "✓"; 
            color: #28a745; 
            font-weight: bold; 
            margin-right: 1rem; 
        }
        .instructions-list { 
            list-style: none; 
            counter-reset: instruction-counter; 
            padding: 0; 
        }
        .instructions-list li { 
            counter-increment: instruction-counter; 
            margin-bottom: 1rem; 
            padding: 1rem; 
            background: #f8f9fa; 
            border-radius: 10px; 
            position: relative; 
            margin-left: 20px; 
        }
        .instructions-list li:before { 
            content: counter(instruction-counter); 
            position: absolute; 
            left: -15px; 
            top: 15px; 
            background: #8B4513; 
            color: white; 
            width: 30px; 
            height: 30px; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            font-weight: bold; 
            font-size: 0.9rem; 
        }
        .recipe-tags { 
            display: flex; 
            gap: 0.5rem; 
            flex-wrap: wrap; 
            margin-top: 2rem; 
        }
        .recipe-tag { 
            background: #e9ecef; 
            color: #666; 
            padding: 0.5rem 1rem; 
            border-radius: 20px; 
            font-size: 0.9rem; 
            font-weight: 500; 
        }
    </style>
</head>
<body>
${recipeHTML}
</body>
</html>`;
    
    // Create and download the HTML file
    const blob = new Blob([fullHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipeTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Copy recipe HTML to clipboard
function copyToClipboard() {
    const recipeHTML = document.getElementById('recipePreview').outerHTML;
    
    // Try modern clipboard API first
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(recipeHTML).then(() => {
            showNotification('Recipe HTML copied to clipboard!');
        }).catch(() => {
            fallbackCopyTextToClipboard(recipeHTML);
        });
    } else {
        // Fallback for older browsers or non-HTTPS
        fallbackCopyTextToClipboard(recipeHTML);
    }
}

// Fallback copy function for older browsers
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('Recipe HTML copied to clipboard!');
    } catch (err) {
        showNotification('Failed to copy to clipboard. Please try manually selecting and copying.', 'error');
    }
    
    document.body.removeChild(textArea);
}

// Print recipe
function printRecipe() {
    const recipeHTML = document.getElementById('recipePreview').innerHTML;
    const recipeTitle = document.getElementById('previewTitle').textContent;
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${recipeTitle}</title>
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    line-height: 1.6; 
                    color: #333; 
                    max-width: 800px; 
                    margin: 0 auto; 
                    padding: 20px; 
                }
                .recipe-title { 
                    font-size: 2rem; 
                    color: #8B4513; 
                    margin-bottom: 1rem; 
                    font-weight: bold; 
                }
                .recipe-description { 
                    font-size: 1rem; 
                    color: #666; 
                    margin-bottom: 2rem; 
                }
                .recipe-image-placeholder { 
                    display: none; 
                }
                .recipe-meta-info { 
                    display: grid; 
                    grid-template-columns: repeat(3, 1fr); 
                    gap: 1rem; 
                    margin-bottom: 2rem; 
                }
                .meta-item { 
                    background: #f8f9fa; 
                    padding: 0.8rem; 
                    border-radius: 5px; 
                    text-align: center; 
                }
                .meta-label { 
                    font-size: 0.8rem; 
                    color: #666; 
                    text-transform: uppercase; 
                    margin-bottom: 0.3rem; 
                }
                .meta-value { 
                    font-size: 1rem; 
                    font-weight: bold; 
                    color: #8B4513; 
                }
                .section-title { 
                    font-size: 1.3rem; 
                    color: #8B4513; 
                    margin: 1.5rem 0 0.8rem 0; 
                    font-weight: bold; 
                    border-bottom: 1px solid #ccc; 
                    padding-bottom: 0.3rem; 
                }
                .ingredients-list, .instructions-list { 
                    margin-bottom: 1.5rem; 
                }
                .ingredients-list li, .instructions-list li { 
                    margin-bottom: 0.5rem; 
                }
                .recipe-tags { 
                    display: none; 
                }
                @media print { 
                    body { font-size: 12pt; } 
                    .recipe-image-placeholder { display: none !important; }
                }
            </style>
        </head>
        <body>${recipeHTML}</body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    
    // Wait a moment for the content to load, then print
    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// Show notification to user
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 500;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Auto-generate preview when user types (debounced)
let generateTimeout;
function autoGeneratePreview() {
    clearTimeout(generateTimeout);
    generateTimeout = setTimeout(generateRecipe, 500);
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Auto-generate preview on input changes
    const formInputs = document.querySelectorAll('#recipeForm input, #recipeForm textarea, #recipeForm select');
    formInputs.forEach(input => {
        input.addEventListener('input', autoGeneratePreview);
    });
    
    // Generate initial preview
    generateRecipe();
});

// Dynamic input event handlers for ingredients and instructions
document.addEventListener('input', function(e) {
    if (e.target.matches('.ingredient-input input') || e.target.matches('.instruction-input textarea')) {
        autoGeneratePreview();
    }
});

// Utility function to validate form data
function validateRecipeData() {
    const title = document.getElementById('recipeTitle').value.trim();
    const ingredients = Array.from(document.querySelectorAll('.ingredient-input input'))
        .map(input => input.value.trim())
        .filter(value => value !== '');
    const instructions = Array.from(document.querySelectorAll('.instruction-input textarea'))
        .map(textarea => textarea.value.trim())
        .filter(value => value !== '');
    
    if (!title) {
        showNotification('Please enter a recipe title', 'error');
        return false;
    }
    
    if (ingredients.length === 0) {
        showNotification('Please add at least one ingredient', 'error');
        return false;
    }
    
    if (instructions.length === 0) {
        showNotification('Please add at least one instruction', 'error');
        return false;
    }
    
    return true;
}

// Enhanced export with validation
function exportHTML() {
    if (!validateRecipeData()) {
        return;
    }
    
    const recipeHTML = document.getElementById('recipePreview').outerHTML;
    const recipeTitle = document.getElementById('previewTitle').textContent;
    
    const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${recipeTitle} | GlutenFree Kitchen</title>
    <style>
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: #333; 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 20px; 
        }
        .recipe-title { 
            font-size: 2.5rem; 
            color: #8B4513; 
            margin-bottom: 1rem; 
            font-weight: bold; 
        }
        .recipe-description { 
            font-size: 1.1rem; 
            color: #666; 
            margin-bottom: 2rem; 
            line-height: 1.6; 
        }
        .recipe-image-placeholder { 
            width: 100%; 
            height: 300px; 
            background: linear-gradient(135deg, #fff8e7 0%, #f4e4bc 100%); 
            border-radius: 15px; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            margin-bottom: 2rem; 
            color: #8B4513; 
            font-weight: bold; 
            border: 2px dashed #8B4513; 
        }
        .recipe-meta-info { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); 
            gap: 1rem; 
            margin-bottom: 2rem; 
        }
        .meta-item { 
            background: #f8f9fa; 
            padding: 1rem; 
            border-radius: 10px; 
            text-align: center; 
        }
        .meta-label { 
            font-size: 0.9rem; 
            color: #666; 
            text-transform: uppercase; 
            letter-spacing: 0.5px; 
            margin-bottom: 0.5rem; 
        }
        .meta-value { 
            font-size: 1.2rem; 
            font-weight: bold; 
            color: #8B4513; 
        }
        .section-title { 
            font-size: 1.5rem; 
            color: #8B4513; 
            margin-bottom: 1rem; 
            font-weight: bold; 
            border-bottom: 2px solid #f0f0f0; 
            padding-bottom: 0.5rem; 
        }
        .ingredients-list { 
            list-style: none; 
            padding: 0; 
        }
        .ingredients-list li { 
            padding: 0.5rem 0; 
            border-bottom: 1px solid #f0f0f0; 
            display: flex; 
            align-items: center; 
        }
        .ingredients-list li:before { 
            content: "✓"; 
            color: #28a745; 
            font-weight: bold; 
            margin-right: 1rem; 
        }
        .instructions-list { 
            list-style: none; 
            counter-reset: instruction-counter; 
            padding: 0; 
        }
        .instructions-list li { 
            counter-increment: instruction-counter; 
            margin-bottom: 1rem; 
            padding: 1rem; 
            background: #f8f9fa; 
            border-radius: 10px; 
            position: relative; 
            margin-left: 20px; 
        }
        .instructions-list li:before { 
            content: counter(instruction-counter); 
            position: absolute; 
            left: -15px; 
            top: 15px; 
            background: #8B4513; 
            color: white; 
            width: 30px; 
            height: 30px; 
            border-radius: 50%; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            font-weight: bold; 
            font-size: 0.9rem; 
        }
        .recipe-tags { 
            display: flex; 
            gap: 0.5rem; 
            flex-wrap: wrap; 
            margin-top: 2rem; 
        }
        .recipe-tag { 
            background: #e9ecef; 
            color: #666; 
            padding: 0.5rem 1rem; 
            border-radius: 20px; 
            font-size: 0.9rem; 
            font-weight: 500; 
        }
    </style>
</head>
<body>
${recipeHTML}
</body>
</html>`;
    
    // Create and download the HTML file
    const blob = new Blob([fullHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${recipeTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Recipe exported successfully!');
}