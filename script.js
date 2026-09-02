//your JS code here. If required.
function secondHighest(arr) {
	let highest = -Infinity;
	let secondH = -Infinity;
	for(let i=0;i<arr.length;i++){
		if(arr[i]>highest){
			secondH = highest;
			highest = arr[i];
		}else if(arr[i]>secondH && arr[i] !== highest){
			secondH = arr[i];
		}
	}
	return secondH;
}