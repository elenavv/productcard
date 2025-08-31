let t = "Разработка сайтов под ключ"; 
let i=0; //счетчик 

function word(){ 
  if (i<t.length){//если счетчик меньше длины строки то выводим на экран
    document.getElementById("t").innerHTML += t.charAt(i);
    i=i+1; //увеличиваем счетчик на 1
    setTimeout(word,100); //вызов функции word с задержкой и печатаем следующий символ
  }
}

word();