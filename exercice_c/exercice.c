#include <unistd.h>
void ft_putchar(char c){
      write(1, &c,1);
}

void ft_putstr_rec(char *str){
    if (*str == '\0') //cas d'arrêt : fin de chaîne
        return;
      
      ft_putchar(*str);// va à cette adress et lis la valeur; 
      ft_putstr_rec(str + 1); 

}

int main(){
   ft_putstr_rec("jeje"); 
}