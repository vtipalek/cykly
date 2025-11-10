// for cyklus ma 3 riadky v jednom:
// 1. specialna premenna ktora urcuje aktualne miesto / iteraciu toho for cykla
// 2. pod akou podmienkou ten for cyklus chceme zastavit (ako if podmienka). Je to vacsinou len do niejakeho cisla
// 3. ako budeme postupovat (vacsinou po jednom, takze i+=1)
// for (let i = 10; i < 20; i+=2) {
// console.log(i);
//}

//1+1
//1+2
//1+3
//...
//1+20
//2+1
//2+2
//...
//20+20

/*for (let i = 0; i < 20; i+=1) {
  for (let j = 0; j < 20; j+=1) {
    console.log(i, "+", j);
  }
}*/

// For cycle su uzitocne ked mame viacere veci ktore chceme spravit naraz
// [ ] English
// [ ] Slovak
// [ ] Chinese
// [ ] Chinese
// [x] Chinese
// [ ] Chinese
// [ ] Chinese
// [ ] Chinese

// priklad facebook

//ULOHA KAZDE PARNE CISLO ABY BOL VYSLEDOK TRI PLUS JEDENAST

for (let i = 0; i < 20; i += 1) {
  for (let j = 0; j < 20; j += 1) {
    if ((i + j) % 2 === 0) {  // len ak je súčet párny
      console.log(i, "+", j, "=", i + j);
    }
  }
}