const fs = require('fs');
const path = require('path');

const filepath=path.join(__dirname,'files');
console.log(filepath);
//create a single file into directory
fs.writeFileSync(`${filepath}/file.txt`, `Hello, World!`);
//create multiple files into directory
for(let i =1;i<5;i++){
    fs.writeFileSync(`${filepath}/files${i}.txt`,`this is file${i}`);
}