const express = require('express');
const app = express();
const router = express.Router();
app.use(myLogger);

router.get('/', (req, res) => {
  res.json({name: "ゆーざーだよん", power: 5});
});

router.get('/info',myLogger, (req, res) => {
  res.json({name: "宍戸翔大", power: 500000});
});

///userの後にIDをつけるとそれが結果として出力される
router.get("/:id", (req, res) => {
  res.send(`ユーザーIDは${req.params.id}だよ`);
});
/*router.post("/:id", (req, res) => {
  res.send(`ユーザーIDは${req.params.id}だよ`);
});
router.delete("/:id", (req, res) => {
  res.send(`ユーザーIDは${req.params.id}だよ`);
});*/

//ミドルウェア
function myLogger(req, res, next) {
  console.log(req.originalUrl);
  next(); //実行を止めない
}
module.exports = router;