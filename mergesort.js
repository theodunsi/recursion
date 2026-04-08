export { mergeSort };

function mergeSort(arr) {
    //base case
    if (arr.length < 2) {
        return arr;
    }
    else {
        let mid = Math.floor(arr.length / 2);
        let left = arr.slice(0, mid);
        let right = arr.slice(mid);

        let sortedLeft = mergeSort(left);
        let sortedRight = mergeSort(right);

        let sortedArr = merge(sortedLeft, sortedRight)

        return sortedArr;
    }
}

function merge(left,right) {
    let i = 0; 
    let j = 0; 
    let array = [];

    while (i < left.length && j < right.length) {
        // compare left[i] and right[j]
        if (left[i] < right[j]) {
            // push the smaller one
            array.push(left[i])
            i++;
        }
        else {
            array.push(right[j])
            j++
        }
    }

    //handle leftovers
    array = array.concat(left.slice(i));
    array = array.concat(right.slice(j));

    return array;
}