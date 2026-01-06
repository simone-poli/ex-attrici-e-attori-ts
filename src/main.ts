//Milestone 1
//Crea un type alias Person per rappresentare una persona generica.

//Il tipo deve includere le seguenti proprietà:

//id: numero identificativo, non modificabile
//name: nome completo, stringa non modificabile
//birth_year: anno di nascita, numero
//death_year: anno di morte, numero opzionale
//biography: breve biografia, stringa
//image: URL dell'immagine, stringa


type persone = {
  readonly id : number,
  readonly nome : string,
  birth_year : number,
  death_year?: number,
  biography : string,
  image : string
}