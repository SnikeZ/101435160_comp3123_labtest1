const fs = require('fs');
const path = require('path');


const currentDir = process.cwd();

const logsDir = path.join(currentDir, 'Logs');
const files = fs.readdirSync(logsDir);

if (files.length != 0) {
    files.forEach(file => {
        const filePath = path.join(logsDir, file);
        console.log(`deleting files... ${file}`);
        fs.unlinkSync(filePath);
    });
}

fs.rmdirSync(logsDir);