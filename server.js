const http = require('http');
const path = require('path');
const fs = require('fs');


const d = path.join(__dirname, "data");
if(!fs.existsSync(d)) fs.mkdirSync(d);

const server = http.createServer((req, res)=>{
    if ( req.url === '/api/logs') {
        const logFilePath = path.join(d, "log.txt");

        if (!fs.existsSync(logFilePath)) {
            res.writeHead(200, {'content-type': 'text/plain'});
            return res.end("No logs available yet.")
        }

        fs.readFile(logFilePath, 'utf-8', (err, logData)=>{
            if(err) {
                res.writeHead(500, {'content-type': 'text/plain'});
            }else{
                res.writeHead(200, {"content-type": 'text/plain; charset=utf-8'});
            }
        });
        return;
    }

})