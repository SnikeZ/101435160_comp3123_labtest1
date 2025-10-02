const fs = require('fs');
const path = require('path');


const currentDir = process.cwd();

const logsDir = path.join(currentDir, 'Logs');


if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

process.chdir(logsDir);
for (let i = 0; i < 10; i++) {
    const fileName = `log${i}.txt`
    fs.writeFileSync(fileName, "");
    console.log(fileName)
}
process.chdir(currentDir);
