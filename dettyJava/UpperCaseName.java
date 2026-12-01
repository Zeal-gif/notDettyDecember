import java.util.Scanner;
public class UpperCaseName {

 static String UpperCase(String text){

  String word = "";

  for(int digit = 0; digit < text.length(); digit++){
      char letter = text.charAt(digit);
      if (letter >= 'a' && letter <= 'z'){
        word = word + (char)(letter - ('a' - 'A'));
    }
    else{
      word = word + letter;
     }
    }
    return word;
    
   }     

public static void main(String[] args){

  Scanner input = new Scanner(System.in);
  System.out.print("Enter a text: ");
  String text = input.nextLine();
  System.out.println(UpperCase(text));  
}
}




