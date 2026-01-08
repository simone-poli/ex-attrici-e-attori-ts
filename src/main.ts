

type Person = {
  readonly id: number,
  readonly nome: string,
  birth_year: number,
  death_year?: number,
  biography: string,
  image: string
}


type ActressNationality =
  | "American"
  | "British,"
  | "Australian"
  | "Israeli-American"
  | "South African"
  | "French"
  | "Indian"
  | "Israeli"
  | "Spanish"
  | "South Korean"
  | "Chinese"


type Actress = Person & {
  most_famous_movies: [string, string, string]
  awards: string,
  nationality: ActressNationality
}

function IsActress(dati: unknown): dati is Actress {
  return (
    typeof dati === 'object' &&
    dati !== null &&
    "id" in dati &&
    typeof dati.id === 'number' &&
    "name" in dati && typeof dati.name === "string" &&
    "birth_year" in dati &&
    typeof dati.birth_year === "number" &&
    "death_year" in dati &&
    typeof dati.death_year === "number" &&
    "biography" in dati &&
    typeof dati.biography === "string" &&
    "image" in dati &&
    typeof dati.image === "string" &&
    "most_famous_movies" in dati &&
    dati.most_famous_movies instanceof Array &&
    dati.most_famous_movies.length === 3 &&
    dati.most_famous_movies.every(m => typeof m === "string") &&
    "awards" in dati &&
    typeof dati.awards === "string" &&
    "nationality" in dati &&
    typeof dati.nationality === "string"
  )
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`https://freetestapi.com/api/v1/actresses/${id}`)
    const dati: unknown = await response.json()
    if (!IsActress(dati)) {
      throw new Error("Formato errato")
    }
    return dati;
  } catch (error) {
    if (error instanceof Error) {
      console.error('Errore nel recupero dell attrice', error)
    } else {
      console.error('Errore sconosciuto', error)
    }
    return null
  }
}

async function getAllActresses(): Promise<Actress[]> {
  try {
     const response = await fetch(`https://freetestapi.com/api/v1/actresses`)
     if(!response.ok){
      throw new Error(`Errore HTTP ${response.status}: ${response.statusText}`)
     }
     const dati: unknown = await response.json()
     if(dati instanceof Array){
      throw new Error('Non è Array')
     }
     const attriciValid: Actress[] = dati.filter(IsActress)
     return attriciValid
  } catch (error) {
    if (error instanceof Error) {
      console.error('Errore nel recupero delle attrici', error)
    } else {
      console.error('Errore sconosciuto', error)
    }
    return []
  }
}