function removeDuplicate(){
    const arr = [1,2,3,4,5,6,2,1,3];
    const newArr=[]
    
    for(let i=0;i<arr.length;i++){
        if(!newArr.includes(arr[i])){
            newArr.push(arr[i]);
        }
    }

    console.log(newArr);
}

removeDuplicate();
