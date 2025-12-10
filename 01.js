let arr = [1,2,3,4,5,6,7,8,9,10]

function ordenar(qtde){
    let val = 0
    for(let j =0;j<qtde -1;j++){
        for(let i =0;i<qtde-j-1;i++){
            if(arr[i]>arr[i+1]){
                val = arr[i]
                arr[i]= arr[i+1]
                arr[i+1]= val
            }
        }
    }
}
function principal(){
    console.log(arr)
    ordenar(arr.length)
    console.log(`números em ordem:`,arr)
}