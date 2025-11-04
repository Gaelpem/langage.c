#include <unistd.h>

void ft_putchar(char c){
     write(1,&c,1);
}

void ft_putstr_rec(char *str){
   
   if(*str == '\0'){
      return; 
   }

     ft_putchar(*str); 
     ft_putstr_rec(str + 1); 
}

int main(){
    ft_putstr_rec("gael"); 
}


#include <unistd.h>  
// Bibliothèque qui contient la fonction write()
// (elle permet d’écrire dans le terminal sans printf)


// Fonction qui affiche un caractère
void ft_putchar(char c){
    // On envoie 1 caractère (c) sur la sortie standard (1 = écran)
    write(1, &c, 1); 
}


// Fonction qui ajoute 1 à la valeur pointée par 'nombre'
void ajouterUn(int *nombre){
    // *nombre signifie : "va à l’adresse contenue dans nombre et prends la valeur qui s’y trouve"
    *nombre = *nombre + 1;  // on ajoute 1 à cette valeur
}


int main(){
    int age = 2;  // On crée une variable 'age' qui contient la valeur 2

    // On passe l’adresse de 'age' à la fonction
    // Cela permet à la fonction de modifier la vraie variable (pas une copie)
    ajouterUn(&age);  

    // On affiche la nouvelle valeur de 'age' (3)
    // 'age + '0'' transforme le nombre en caractère ASCII
    // Exemple : 3 + '0' = caractère '3'
    ft_putchar(age + '0'); 
}