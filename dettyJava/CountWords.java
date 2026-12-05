public class CountWords {
static int fiveSentence(String sentence) {
    
    int wordLength = 0;
    int count = 0;
    
        
        for (int num = 0; num < words.length(); num++) {
            if (sentence.charAt(number) == ' ') {
                if (wordLength > 5) {
                    count++;
                }
                wordLength = 0;
            } else {
                wordLength++;
            }
        }
        if (wordLength > 5) {
            count++;
        }
        return count;
    }
    public static void main(String[] args) {
        System.out.println(fiveSentence("first solve the problem then write the code"));;
    }
}









