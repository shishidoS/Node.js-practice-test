const express = require('express');
const { getMaxListeners } = require('../app');
const router = express.Router();

const db = [
    {name:'taro',mail:'taro@gmail.com'},
    {name:'hanako',mail:'hanako@gmail.com'},
    {name:'jiro',mail:'jiro@gmail.com'}
];

router.get('/',function(req,res,next){
    const data ={
        title: 'Hello, World!',
        message:'データを渡すよ',
        db:db,
        id: '',      // 追加
        pass: ''     // 追加
    }
    res.render('hello',data);
})


router.post('/',function(req,res,next){
    const data ={
        title: 'Hello',
        message:req.body.id+'さん、パスワードは'+req.body.pass.length+'文字数ですね',
        id: req.body.id,
        pass: req.body.pass,
    }
    res.render('hello',data);
})

module.exports = router;