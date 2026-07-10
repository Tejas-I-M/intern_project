const fs = require('fs');
const { execFileSync } = require('child_process');
const file = './ai-bi-chatbot-project-main/web_analytics_platform/frontend/js/views/AdvancedView.js';
let content = fs.readFileSync(file, 'utf8');

// Replace all combinations of backticks at the end of the render string to be exactly one
content = content.replace(/<\/section>([\\\\s]+);/, '</section>\;');

// Write back
fs.writeFileSync(file, content, 'utf8');

// Verify syntax using Node's parser so ES module imports are accepted.
try {
    execFileSync(process.execPath, ['--input-type=module', '--check', '-'], {
        input: content,
        stdio: ['pipe', 'pipe', 'pipe']
    });
    console.log("Syntax is valid!");
} catch (e) {
    console.error("Syntax Error:", e.stderr?.toString() || e.message);
    process.exitCode = 1;
}
