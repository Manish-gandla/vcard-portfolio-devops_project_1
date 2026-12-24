
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <html>
            <head>
                <title>DevOps CI/CD Project</title>
            </head>
            <body>
                <h1>Production CI/CD Pipeline</h1>
                <h2>Welcome to My DevOps Application!</h2>
                <p>Successfully deployed using Node.js.</p>
            </body>
        </html>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});