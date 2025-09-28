let count = 1;

function increase() {
	count++;
	document.getElementById("ctr_data").innerHTML = count;
}

function decrease() {
	count--;
	document.getElementById("ctr_data").innerHTML = count;
}