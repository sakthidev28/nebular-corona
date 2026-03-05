const fs = require('fs');
const path = require('path');

function replaceInDir(dirName) {
    const files = fs.readdirSync(dirName);

    files.forEach(file => {
        const fullPath = path.join(dirName, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInDir(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf-8');
            let initialContent = content;

            // Replace `$string` template literals
            content = content.replace(/`\$\$\{/g, '`₹${');
            // Replace direct `$` strings (like $${shippingPrice})
            content = content.replace(/\$\$\{/g, '₹${');
            // replace plain `$${stats` kinds too
            content = content.replace(/\$`\$\{/g, '₹`${');
            // Also some manual edits directly if any matches `$${`
            content = content.replace(/\$([\d\.]+)/g, '₹$1');

            if (content !== initialContent) {
                fs.writeFileSync(fullPath, content);
                console.log('Replaced currency in:', fullPath);
            }
        }
    });
}
console.log('Starting symbol replacement...');
replaceInDir('C:/Users/Gokulnath R/.gemini/antigravity/playground/nebular-corona/client/src');
