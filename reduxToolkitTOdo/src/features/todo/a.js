const duplicate= function(arr) {
    let b= arr.concat(arr);
    return b;
}
let arr=[1,2,3]
console.log(duplicate(arr));

