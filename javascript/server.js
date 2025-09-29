const express = require('express');
const app = express();
const PORT= 3000;
const userRouter = require('./routes/user');
const multer = require("multer");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // 保存先ディレクトリ
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.originalname);
  }
});
const upload = multer({ storage }); // ファイルの保存先ディレクトリ

app.use(myLogger);//一番上に書くこと！

//app.use(express.static('public'));
app.set("view engine","ejs");//テンプレートエンジン

app.get('/', (req, res) => {
  //res.send("<h1>こんにちは</h1>");
  //res.sendStatus(400);
  //res.status(500).send("エラーだよ");
  //res.status(500).json({msg:"エラーだよ"});
  res.render("index",{text:"これはejsのテストだよ"}); //本来はtext部分にDBからの値を渡してテンプレートに埋め込む
});

/*app.get('/user', (req, res) => {
  res.json({name: "宍戸翔大", power: 500000});
});

app.get('/feeling',(req,res) => {
    
    res.json({feeling: "帰りたいな"});
});
*/


//ルーティング
app.use("/user",userRouter);
//app.use("/auth",authRouter);
//app.use("/A",ARouter);
//app.use("/Client",ClientRouter);

//ミドルウェア
function myLogger(req, res, next) {
  console.log(req.originalUrl);
  next(); //実行を止めない
}

//ファイルの保存
app.post('/upload',upload.single('file'),(req,res) =>{
  res.json(req.file);
});

app.listen(PORT, () => console.log(`サーバー動いたぜ`));