// Pouzivatel zada dve cisla: zaciatok a koniec. Vytlacte cisla po jednom na kazdom riadku aby vysledok spolocnik riadkov tvoril pyramidu.

// Vstup: 1,5
// Vystup
1
12
123
1234
12345

// premenne, if, for cykle
// for cyckle su uziotcne na dynamicky vystup alebo dynamicke spravanie

// for cyckle:
// - ciel je opakovat kod
// - aby to urobil ten for cyklus, musime mu povedat od kadial do kadial
// - ako rychlo to opakovat alebo ako cez to prekracovat (napriklad po jednom, po dvoch)
// let i = 0; // od 0
// i < 10; // do 10
// i+=1; // po jednom



for (let i=1; i <= 5; i++) {
  let jeden_riadok = ""
  for (let j=1; j <= i; j++) {
    jeden_riadok += j
  }
  console.log(jeden_riadok);
}

// Damaca
// Skusit sa pohrat s tymto kodom, vymazat riadky, opravit riadky, a zistit co sa stane, co vlaste roby kazda cast.

// Vyskumne: co su zoznamy v javascripte? (Napriklad [1,2,3])
// Mohli by sme vytvorit program ktory ulozi cisla od 1 do 10 do zoznamu. 
// A potom ten zoznam vytlaci