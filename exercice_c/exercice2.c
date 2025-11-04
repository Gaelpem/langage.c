#include <unistd.h>

void ft_putchar(char c){
  
  write(1,&c,1); 

}

void ft_putnbr(int nb){
    if(nb < 0){
         nb = -nb; 
        
    }


    if(nb >= 10){
          //appel à la recursion 
          ft_putnbr(nb /10); // on descend 
          // on remonte grace aux restes 

          ft_putchar(nb%10 + '0');// on affiche le reste
    }else{
        // n<10
        ft_putchar(nb + '0'); 
    }
}


int main(){

     ft_putnbr(123); 
    
}