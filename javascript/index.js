let text = "Hello, world!";
console.log(text);

//定数 定数は変更不可能な変数
const texter = "Hello?hell";

console.log(texter);

//配列
let inoki = ['いち', 'にー', 'さん', 'だー'];
console.log(inoki[2]);

//関数
const test = (arg) => {
  console.log(`アロー関数daze: ${arg}`);
}

//ループ
let index=0;
while (index<inoki.length) {
  console.log(index);
  test(arg=inoki[index]);
  index++;
  if (index==3) {
    console.log("なんだって！");
  }else {
    console.log("まだまだ");
  }
}

//オブジェクト
const obj = {
  name: "ウルトラマン タロウ",
  age: 273,
  height: 191,
  kamen: () => {
    console.log("仮面ライダーのほうがいいやろ");
  }
};

console.log(obj.name);
console.log(obj.kamen());

document.getElementsByTagName("button")[0].addEventListener("click", () => {
  alert("クリックされたよ");
});