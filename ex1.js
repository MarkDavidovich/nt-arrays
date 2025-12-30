//*EX1

const genes = ["ACADM", "GLMN", "RLF", "AZIN2", "CRYZ"];
let newStrand = [];

newStrand.push(genes[0], genes[1], genes[genes.length - 1], genes[2], genes[3], genes[3]);
newStrand.unshift("FXT");
console.log(newStrand);
