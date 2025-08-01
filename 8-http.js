const http=require('http')
const server=http.createServer((req,res)=>{
    if (req.url==='/'){
        res.end('Welcome to our home page')}
    if (req.url==='/about'){
        res.end('Welcome to short history')}
    res.end(`<h1>Oops</h1><p>Sorry, but the page you are looking for does not exist.</p>
        <a href="/">Go to Home</a>`) 
    })

server.listen(5000)