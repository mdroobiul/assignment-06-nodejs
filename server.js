const http = require('http');
const path = require('path');
const fs = require('fs');

const d = path.join(__dirname, "data");
if (!fs.existsSync(d)) fs.mkdirSync(d);

const server = http.createServer((req, res) => {

    if (req.url === '/api/logs') {
        const logFilePath = path.join(d, "log.txt");
        
       
        if (!fs.existsSync(logFilePath)) {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            return res.end("No logs available yet.");
        }

    
        fs.readFile(logFilePath, 'utf8', (err, logData) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end("500 - Error reading log file");
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(logData); 
            }
        });
        return; 
    }

   
    let filePath = '';
    let statusCode = 200;
    let logMessage = '';

    if (req.url === '/') {
        filePath = 'homePage.html';
        logMessage = "You visit my home Page\n";
    } else if (req.url === '/about') {
        filePath = 'aboutPage.html';
        logMessage = "You visit my about Page\n";
    } else if (req.url === '/contact') {
        filePath = 'contactPage.html';
        logMessage = "You visit my contact Page\n";
    } else {
        filePath = 'other.html';
        logMessage = "You visit my 404 Page\n";
        statusCode = 404;
    }

    fs.appendFile(path.join(d, "log.txt"), logMessage, (err) => {
        if (err) console.log("Error writing to log file");
    });


    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end("500 - Error loading html file");
        } else {
            res.writeHead(statusCode, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
});

server.listen(5000, () => {
    console.log("Server is running on port no 5000");
});