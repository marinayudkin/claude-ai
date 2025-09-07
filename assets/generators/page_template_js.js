// Page Template Generator JavaScript

// Global variables to track items
let faqItemCount = 0;
let tipItemCount = 0;
let referenceItemCount = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    initializeSections();
});

function setupEventListeners() {
    // Section toggle listeners
    document.getElementById('includeFaq').addEventListener('change', toggleSection);
    document.getElementById('includeTips').addEventListener('change', toggleSection);
    document.getElementById('includeReferences').addEventListener('change', toggleSection);
    
    // Auto-update preview on input
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(updatePreviewIfGenerated, 300));
    });
}

function initializeSections() {
    // Add initial items to optional sections
    addFaqItem();
    addTipItem();
    addReferenceItem();
}

function toggleSection(event) {
    const sectionId = event.target.id.replace('include', '').toLowerCase() + 'Section';
    const section = document.getElementById(sectionId);
    
    if (event.target.checked) {
        section.style.display = 'block';
        section.style.animation = 'slideIn 0.3s ease-out';
    } else {
        section.style.display = 'none';
    }
}

// FAQ Functions
function addFaqItem() {
    faqItemCount++;
    const faqItems = document.getElementById('faqItems');
    const faqDiv = document.createElement('div');
    faqDiv.className = 'faq-input';
    faqDiv.innerHTML = `
        <input type="text" placeholder="FAQ Question ${faqItemCount}" id="faqQuestion${faqItemCount}">
        <div style="display: flex; gap: 0.5rem;">
            <textarea placeholder="FAQ Answer ${faqItemCount}" id="faqAnswer${faqItemCount}" style="min-height: 60px;"></textarea>
            <button type="button" class="remove-btn" onclick="removeFaqItem(this)">Remove</button>
        </div>
    `;
    faqItems.appendChild(faqDiv);
}

function removeFaqItem(button) {
    if (document.getElementById('faqItems').children.length > 1) {
        button.closest('.faq-input').remove();
    }
}

// Tips Functions
function addTipItem() {
    tipItemCount++;
    const tipItems = document.getElementById('tipItems');
    const tipDiv = document.createElement('div');
    tipDiv.className = 'item-input';
    tipDiv.innerHTML = `
        <textarea placeholder="Tip ${tipItemCount}" id="tip${tipItemCount}" style="min-height: 60px;"></textarea>
        <button type="button" class="remove-btn" onclick="removeTipItem(this)">Remove</button>
    `;
    tipItems.appendChild(tipDiv);
}

function removeTipItem(button) {
    if (document.getElementById('tipItems').children.length > 1) {
        button.closest('.item-input').remove();
    }
}

// References Functions
function addReferenceItem() {
    referenceItemCount++;
    const referenceItems = document.getElementById('referenceItems');
    const referenceDiv = document.createElement('div');
    referenceDiv.className = 'item-input';
    referenceDiv.innerHTML = `
        <textarea placeholder="Reference ${referenceItemCount} (e.g., Author Name. 'Article Title.' Website Name, Date.)" id="reference${referenceItemCount}" style="min-height: 60px;"></textarea>
        <button type="button" class="remove-btn" onclick="removeReferenceItem(this)">Remove</button>
    `;
    referenceItems.appendChild(referenceDiv);
}

function removeReferenceItem(button) {
    if (document.getElementById('referenceItems').children.length > 1) {
        button.closest('.item-input').remove();
    }
}

// Preview Generation
function generatePreview() {
    const pageTitle = document.getElementById('pageTitle').value || 'Page Title';
    const pageSubtitle = document.getElementById('pageSubtitle').value;
    const mainContent = document.getElementById('mainContent').value;
    const pageCategory = document.getElementById('pageCategory').value;
    const pageAuthor = document.getElementById('pageAuthor').value;
    const pageTags = document.getElementById('pageTags').value;
    
    let html = `
        <div class="page-title">${escapeHtml(pageTitle)}</div>
    `;
    
    if (pageSubtitle) {
        html += `<div class="page-subtitle">${escapeHtml(pageSubtitle)}</div>`;
    }
    
    // Meta information
    html += `<div class="page-meta">`;
    if (pageCategory !== 'general') {
        html += `
            <div class="meta-item">
                <div class="meta-label">Category</div>
                <div class="meta-value">${formatCategory(pageCategory)}</div>
            </div>
        `;
    }
    if (pageAuthor) {
        html += `
            <div class="meta-item">
                <div class="meta-label">Author</div>
                <div class="meta-value">${escapeHtml(pageAuthor)}</div>
            </div>
        `;
    }
    html += `
        <div class="meta-item">
            <div class="meta-label">Created</div>
            <div class="meta-value">${new Date().toLocaleDateString()}</div>
        </div>
    </div>`;
    
    // Main content
    if (mainContent) {
        html += `
            <div class="content-section">
                <h2 class="section-title">Content</h2>
                <div class="main-content-text">${formatContent(mainContent)}</div>
            </div>
        `;
    }
    
    // FAQ Section
    if (document.getElementById('includeFaq').checked) {
        html += generateFaqHtml();
    }
    
    // Tips Section
    if (document.getElementById('includeTips').checked) {
        html += generateTipsHtml();
    }
    
    // References Section
    if (document.getElementById('includeReferences').checked) {
        html += generateReferencesHtml();
    }
    
    // Tags
    if (pageTags) {
        html += generateTagsHtml(pageTags);
    }
    
    document.getElementById('pagePreview').innerHTML = html;
}

function generateFaqHtml() {
    const faqItems = document.getElementById('faqItems').children;
    let faqHtml = `
        <div class="content-section">
            <h2 class="section-title">Frequently Asked Questions</h2>
    `;
    
    for (let i = 0; i < faqItems.length; i++) {
        const question = document.getElementById(`faqQuestion${i + 1}`)?.value;
        const answer = document.getElementById(`faqAnswer${i + 1}`)?.value;
        
        if (question && answer) {
            faqHtml += `
                <div class="faq-item">
                    <div class="faq-question">${escapeHtml(question)}</div>
                    <div class="faq-answer">${escapeHtml(answer)}</div>
                </div>
            `;
        }
    }
    
    faqHtml += `</div>`;
    return faqHtml;
}

function generateTipsHtml() {
    const tipItems = document.getElementById('tipItems').children;
    let tipsHtml = `
        <div class="content-section">
            <h2 class="section-title">Tips & Best Practices</h2>
            <div class="tips-list">
    `;
    
    for (let i = 0; i < tipItems.length; i++) {
        const tip = document.getElementById(`tip${i + 1}`)?.value;
        
        if (tip) {
            tipsHtml += `
                <div class="tip-item">${escapeHtml(tip)}</div>
            `;
        }
    }
    
    tipsHtml += `</div></div>`;
    return tipsHtml;
}

function generateReferencesHtml() {
    const referenceItems = document.getElementById('referenceItems').children;
    let referencesHtml = `
        <div class="content-section">
            <h2 class="section-title">References</h2>
            <div class="references-list">
    `;
    
    for (let i = 0; i < referenceItems.length; i++) {
        const reference = document.getElementById(`reference${i + 1}`)?.value;
        
        if (reference) {
            referencesHtml += `
                <div class="reference-item">${escapeHtml(reference)}</div>
            `;
        }
    }
    
    referencesHtml += `</div></div>`;
    return referencesHtml;
}

function generateTagsHtml(tagsString) {
    const tags = tagsString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    if (tags.length === 0) return '';
    
    let tagsHtml = `<div class="page-tags">`;
    tags.forEach(tag => {
        tagsHtml += `<span class="page-tag">${escapeHtml(tag)}</span>`;
    });
    tagsHtml += `</div>`;
    
    return tagsHtml;
}

// Utility Functions
function formatContent(content) {
    // Simple markdown-like formatting
    return content
        .split('\n\n')
        .map(paragraph => {
            if (paragraph.trim() === '') return '';
            
            // Handle lists
            if (paragraph.includes('\n-') || paragraph.includes('\n*')) {
                const lines = paragraph.split('\n');
                let listHtml = '<ul>';
                let inList = false;
                
                lines.forEach(line => {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
                        if (!inList) {
                            listHtml += '<ul>';
                            inList = true;
                        }
                        listHtml += `<li>${escapeHtml(trimmed.substring(1).trim())}</li>`;
                    } else if (trimmed && inList) {
                        listHtml += '</ul>';
                        listHtml += `<p>${escapeHtml(trimmed)}</p>`;
                        inList = false;
                    } else if (trimmed && !inList) {
                        listHtml += `<p>${escapeHtml(trimmed)}</p>`;
                    }
                });
                
                if (inList) listHtml += '</ul>';
                return listHtml;
            }
            
            // Handle numbered lists
            if (/^\d+\./.test(paragraph.trim())) {
                const lines = paragraph.split('\n');
                let listHtml = '<ol>';
                
                lines.forEach(line => {
                    const trimmed = line.trim();
                    if (/^\d+\./.test(trimmed)) {
                        const content = trimmed.replace(/^\d+\.\s*/, '');
                        listHtml += `<li>${escapeHtml(content)}</li>`;
                    } else if (trimmed) {
                        listHtml += `<p>${escapeHtml(trimmed)}</p>`;
                    }
                });
                
                listHtml += '</ol>';
                return listHtml;
            }
            
            return `<p>${escapeHtml(paragraph.trim())}</p>`;
        })
        .join('');
}

function formatCategory(category) {
    const categories = {
        'blog': 'Blog Post',
        'guide': 'How-to Guide',
        'documentation': 'Documentation',
        'landing': 'Landing Page',
        'portfolio': 'Portfolio',
        'general': 'General'
    };
    return categories[category] || category;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function updatePreviewIfGenerated() {
    const preview = document.getElementById('pagePreview');
    if (preview && !preview.querySelector('.preview-placeholder')) {
        generatePreview();
    }
}

// Export Functions
function exportAsHtml() {
    const previewContent = document.getElementById('pagePreview').innerHTML;
    const pageTitle = document.getElementById('pageTitle').value || 'Generated Page';
    
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(pageTitle)}</title>
    <style>
        /* Include the CSS styles here */
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #fff8e7 0%, #f4e4bc 100%);
            min-height: 100vh;
            margin: 0;
            padding: 2rem;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        ${getCSSForExport()}
    </style>
</head>
<body>
    <div class="container">
        ${previewContent}
    </div>
</body>
</html>`;
    
    downloadFile(fullHtml, `${pageTitle.toLowerCase().replace(/[^a-z0-9]/g, '-')}.html`, 'text/html');
}

function exportAsMarkdown() {
    const pageTitle = document.getElementById('pageTitle').value || 'Generated Page';
    const pageSubtitle = document.getElementById('pageSubtitle').value;
    const mainContent = document.getElementById('mainContent').value;
    const pageAuthor = document.getElementById('pageAuthor').value;
    
    let markdown = `# ${pageTitle}\n\n`;
    
    if (pageSubtitle) {
        markdown += `*${pageSubtitle}*\n\n`;
    }
    
    if (pageAuthor) {
        markdown += `**Author:** ${pageAuthor}\n`;
    }
    
    markdown += `**Date:** ${new Date().toLocaleDateString()}\n\n`;
    
    if (mainContent) {
        markdown += `## Content\n\n${mainContent}\n\n`;
    }
    
    // Add FAQ section
    if (document.getElementById('includeFaq').checked) {
        markdown += `## FAQ\n\n`;
        const faqItems = document.getElementById('faqItems').children;
        
        for (let i = 0; i < faqItems.length; i++) {
            const question = document.getElementById(`faqQuestion${i + 1}`)?.value;
            const answer = document.getElementById(`faqAnswer${i + 1}`)?.value;
            
            if (question && answer) {
                markdown += `### ${question}\n\n${answer}\n\n`;
            }
        }
    }
    
    // Add Tips section
    if (document.getElementById('includeTips').checked) {
        markdown += `## Tips\n\n`;
        const tipItems = document.getElementById('tipItems').children;
        
        for (let i = 0; i < tipItems.length; i++) {
            const tip = document.getElementById(`tip${i + 1}`)?.value;
            if (tip) {
                markdown += `- ${tip}\n`;
            }
        }
        markdown += '\n';
    }
    
    // Add References section
    if (document.getElementById('includeReferences').checked) {
        markdown += `## References\n\n`;
        const referenceItems = document.getElementById('referenceItems').children;
        
        for (let i = 0; i < referenceItems.length; i++) {
            const reference = document.getElementById(`reference${i + 1}`)?.value;
            if (reference) {
                markdown += `${i + 1}. ${reference}\n`;
            }
        }
    }
    
    downloadFile(markdown, `${pageTitle.toLowerCase().replace(/[^a-z0-9]/g, '-')}.md`, 'text/markdown');
}

function copyToClipboard() {
    const previewContent = document.getElementById('pagePreview').innerHTML;
    
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(previewContent).then(() => {
            showNotification('HTML content copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = previewContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('HTML content copied to clipboard!');
    }
}

function printPage() {
    const previewContent = document.getElementById('pagePreview').innerHTML;
    const pageTitle = document.getElementById('pageTitle').value || 'Generated Page';
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${escapeHtml(pageTitle)}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                ${getCSSForExport()}
                @media print {
                    body { margin: 0; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            ${previewContent}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function getCSSForExport() {
    return `
        .page-title { font-size: 2rem; color: #8B4513; margin-bottom: 1rem; font-weight: bold; text-align: center; }
        .page-subtitle { font-size: 1.1rem; color: #666; margin-bottom: 2rem; text-align: center; font-style: italic; }
        .page-meta { display: flex; justify-content: center; gap: 2rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .meta-item { background: #f8f9fa; padding: 0.8rem 1.2rem; border-radius: 10px; text-align: center; }
        .meta-label { font-size: 0.8rem; color: #666; text-transform: uppercase; font-weight: 600; }
        .meta-value { font-size: 1rem; font-weight: bold; color: #8B4513; }
        .section-title { font-size: 1.5rem; color: #8B4513; margin: 2rem 0 1rem 0; font-weight: bold; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem; }
        .main-content-text { font-size: 1.1rem; line-height: 1.8; margin-bottom: 2rem; }
        .faq-item { background: #f8f9fa; border-radius: 10px; margin-bottom: 1rem; overflow: hidden; }
        .faq-question { background: #8B4513; color: white; padding: 1rem; font-weight: bold; }
        .faq-answer { padding: 1rem; color: #666; }
        .tip-item { background: #e8f5e8; border-left: 4px solid #28a745; padding: 1rem; margin-bottom: 1rem; border-radius: 5px; }
        .reference-item { background: #f8f9fa; padding: 1rem; margin-bottom: 1rem; border-radius: 5px; }
        .page-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 2rem; justify-content: center; }
        .page-tag { background: #e9ecef; color: #666; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; }
        ul, ol { margin: 1rem 0; padding-left: 2rem; }
        p { margin-bottom: 1rem; }
    `;
}

function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    showNotification(`File "${filename}" downloaded successfully!`);
}

function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}