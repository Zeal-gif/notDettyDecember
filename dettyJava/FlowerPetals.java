public class FlowerPetals {
    static void inLove(int flower1, int flower2) {
    
        if (flower1 % 2 == 0 && flower2 % 2 == 1) {
            System.out.println(true);
            
        } else if (flower1 % 2 == 1 && flower2 % 2 == 0) {
            System.out.println(true);
            
        } else {
            System.out.println(false);
        }
    }

    public static void main(String[] args) {
        inLove(1, 4); // true
        inLove(2, 2); // false
    }
}



