#include <unistd.h>

void ft_putchar(char c){
  write(1,&c,1); 
}

//ecrire une partie qui va pouvoir afficher les combinaison donner par n 

void ft_combinaison(int combinaison[], int n){
  int i = 0; 
      if(i<n){
  ft_putchar(combinaison[i] + '0'); 
   
}
 i++; 
}
// ecrire une partie qui va afficher les virgule mais la virgule ne doit pas etre afficher juste apres le dernier valeur

void  ft_generate_combinaisons(int combinaison, int pos , int n){
  int i = 0; 
  while(pos == n){
     ft_combinaison(combinaison, n);// on affiche les chiffres  
    if(combinaison[pos] != 10 - n || combinaison[n-1] != 9){
       write(1,",",2);// si le 1er chap est différent du premier ou bien le dernier chiffre est différent du dernier on ne met pas de virgule
return ;  
 }
i++; 
 
}


