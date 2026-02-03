function uniqueString (name) {
    // console.log(name.length)
    const arr = [...name];

    for(let i=0; i<name.length; i++){
        for(let j=1; j<name.length; j++){
            if(arr[i] == arr[i+j]){
                return false;
            }   
        }
    }
    return true;
}

console.log(uniqueString('abcdef'));
console.log(uniqueString('hello'));
console.log(uniqueString('Rafid'));
