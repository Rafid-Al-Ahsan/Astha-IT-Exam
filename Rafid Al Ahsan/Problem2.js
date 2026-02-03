function uniqueString (name) {
    // console.log(name.length)
    const arr = [...name];
    let subString = ``;

    for(let i=0; i<name.length; i++){
        if(arr[i] != arr[i+1] & i==0){
            subString = `${arr[i]}${arr[i+1]}`   
        }
        else if (arr[i] != arr[i+1] & i<name.length-1){
            subString = `${subString}${arr[i+1]}`
        }

    }
    return subString;
}

console.log(uniqueString('abcabcbb'));