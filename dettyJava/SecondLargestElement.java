public class SecondLargest {
    static int secondLargestElement(int[] numbers) {
        int largest = [0];
        int second = [0];
        for (int digit = 1; digit < number.length; digit++) {
            if (numbers[digit] > largest) {
                second = largest;
                largest = numbers[digit];
            } else if (numbers[digit] > second && numbers[digit] != largest) {
                second = numbers[digit];
            }
        }
        return second;
    }
    public static void main(String[] args) {
        int[] array = {91, 54, 60, 80, 20};
        System.out.println(secondLargestElement(array));
    }
}
