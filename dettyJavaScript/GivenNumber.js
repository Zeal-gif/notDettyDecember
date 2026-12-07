const number = [10, 20, 30, 40, 50, 60, 0, 80, 90]
let index = -1;
let givenNumber = 60;

	for(let num = 0; num < number.lenght; num++){
		if (number[num] == givenNumber){
			index = num;
			break;
		}
	}
	console.log(index)


