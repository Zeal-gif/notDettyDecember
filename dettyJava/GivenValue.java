public class GivenValue {
public static void main(String[] args) {

int[] number = {10, 20, 30, 40, 50, 60, 0, 80, 90}
int index = -1;
int givenNumber = 60;

	for(int num = 0; num< number.lenght; num++){
		if (number[num] == givenNumber){
			index = num;
			break;
		}
	}
	else;
	System.out.println(index)
}
}
