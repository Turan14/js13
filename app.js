let numbers = [-4, 5, -6, 2, 0, 8];

let newArr = numbers.map(num => {
    if (num < 0) {
        return -num;      
    } else if (num > 0) {
        return num * 2;   
    } else {
        return 0;        
    }
});

console.log(newArr);
