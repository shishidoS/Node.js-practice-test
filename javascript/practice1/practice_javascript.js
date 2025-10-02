alert("Hello World!");
console.log("Hello World!");//コメントアウト

//変数と宣言
//const 初期化後に再代入不可　設定系変数向き　コードの安全性が高まるためおすすめ
const pi = 3.14;
//pi = 3.14159;これ入れたらエラーになる
console.log(pi);
//let varも使える　初期化後に再代入可能　値を入れ替える変数向き　for文のiなどに使用する 
let radius = 5;

//if文 等しい=== 等しくない!== より大きい> より小さい< 以上>= 以下<=  AND&&でA条件かつB条件 OR||でA条件またはB条件
if (A===B){
    //AとBが等しい場合の処理
}else if (A>B){
    //AがBより大きい場合の処理
}else{
    //AがBより小さい場合の処理
}   
null; //nullは値がないことをわざとやっている　推奨
undefined; //undefinedは値が未定義であることを示す　非推奨

//配列constで宣言することが多い letでも可
const bejitable = ["carrot", "broccoli", "spinach"];
const fruits = ["apple", "banana", "cherry",bejitable[0]];

console.log(fruits[0]);//apple
console.log(fruits[3]);//carrot bejitable[0]を参照している
console.log(fruits.length);//4

//ループ文 for(初期値;条件;増減){処理}となる
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

//関数 function 関数名(引数){処理} 呼び出しは関数名(引数);
function 関数名(引数用変数){
    //処理
}
const 関数名 = () =>{  //アロー関数
    //処理
}

関数名(引数);//呼び出し
関数名({//引数でのオブジェクト化
    //引数の処理
});//引数がない場合

//オブジェクト constで宣言することが多い letでも可  オブジェクト名 = {プロパティ名:値, プロパティ名:値, メソッド名:関数}
const person = {
    name: "田中太郎",
    age: 30,
};

//thisはオブジェクトの中でそのオブジェクトを指す アロー関数内だと結果がおかしくなる
const snsuser = {
    id:1,
    username: "山田花子",
    post: function(contents){
        return  contents + "と投稿しました"+ this.username+"が";
    }
};

console.log(snsuser.post("こんにちは"));//こんにちはと投稿しました山田花子が

console.log(person.name);//田中太郎 idはプロパティともいう
console.log(person.age);//30

const kansuu ={
    syori: function(){
        //処理
    },
    settings:{
        set:true,
    }
};

kansuu.syori();//呼び出し kansuuのオブジェクトから syoriメソッドを呼び出す
kansuu.settings.set = false;//kansuuのオブジェクトからsettingsオブジェクトのsetプロパティをfalseに変更


//標準組み込みオブジェクト　標準組み込み関数 ごく基礎的なもの
parseInt("123");//文字列を整数に変換
parseFloat("3.14");//文字列を浮動小数点数に変換
String(123);//数値を文字列に変換
Number("3.14");//文字列を数値に変換

//Mathオブジェクト
Math.PI;//円周率
Math.round(3.6);//四捨五入 4
Math.ceil(3.1);//切り上げ 4
Math.floor(3.9);//切り捨て 3
Math.random();//0以上1未満のランダムな数値を返す

//ブラウザAPI
windew.innerWidth;//ブラウザの幅
window.innerHeight;//ブラウザの高さ  どの端末で表示しているかなどの分岐できる
alert("Hello World!");//アラートを表示
window.document;//HTMLドキュメントを取得(HTMLやCSSを操作できる)

//index.htmlの<div id="ID名"></div>に文字列を追加する例
document.querySelector("#shishido").textContent = "宍戸";//idがshishidoの要素を取得してtextContentで文字列を追加
document.querySelector("#shishido").style.color = "red";//文字色を赤に変更
document.querySelector("#shishido").style.fontSize = "24px";//文字サイズを24pxに変更

//複数ID取得の場合は
document.querySelectorAll(".class名");//class名で取得する場合
