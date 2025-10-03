const http = require('http'); //HTTPモジュールHTTP通信のためのもの
const fs = require('fs'); //ファイルシステムモジュール（ファイルアクセスで内容を読み込んだり書き出したりする）
const url = require('url'); //URLモジュール（URLから特定の値を取り出す）

const html = fs.readFileSync('./index.html','utf-8'); //index.htmlを読み込む


var server = http.createServer((req,res)=>{
    const address = url.parse(req.url); //URLをパース(分解)する
    res.writeHead(200,{'Content-Type':'text/html;'})//ヘッダー情報を出力するところ
    switch(address.pathname){//URLのパス名で条件分岐してレスポンスを返す
        case '/':
            res.write(html);
            break
            default:
                res.write('<html><body><h1>404 Not Found </h1></body></html>');

    }
    res.end(); //レスポンスを終了する
});
//HTTPのcreateServerメソッドでサーバーを立てる
server.listen(3000);
console.log('サーバー動作パス ： http://localhost:3000'); //サーバーが立ち上がったことをコンソールに表示