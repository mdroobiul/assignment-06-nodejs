const http = require('http');
const path = require('path');
const fs = require('fs');


const d = path.join(__dirname, "data");
if(!fs.existsSync(d)) fs.mkdirSync(d);

const server = http.createServer((req, res)=>{
    
})