let khaiBao = [1, 2, 3, 4, 1, 1, 5];

let soK = 1;
let demK = 0;

for( let i = 0; i < khaiBao.length;
    i = i + 1){
        if( khaiBao[i] === soK){
         demK = demK + 1;
        }
    }

alert("số lần k xuất hiện là " + demK);
