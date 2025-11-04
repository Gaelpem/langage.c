#include <unistd.h>


void ft_putchar(char c){
    write(1, &c,1); 
}


void  ft_putnbr(int nb){
    
      if(nb<0){
           nb= -nb ; 
      }

      if(nb>= 10){
          ft_putnbr(nb/10); 
          ft_putchar(nb%10  + '0'); 
      }else{
         ft_putchar(nb + '0'); 
      }
}

int ft_somme(int n){
    if(n==0){
        return 0 ;
    }

    return n + ft_somme(n-1); 
}


int main(){
     int resultat = ft_somme(3); 
     ft_putnbr(resultat);
     
}