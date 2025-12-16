import { Injectable } from "@nestjs/common";
import { readFile, writeFile } from "fs/promises";

@Injectable()
export class ApointmentsRepository{
    
async findOne(id: string) {
// on va récuperer les données depuis notre fichier json
const content= await readFile("apointments .json","utf-8")
// on va convertir nos données en objet
const apointments= JSON.parse(content)
// on va retourner l'objet dont la clé est id
return apointments[id]
}

async findAll() {
const content= await readFile("apointments.json", "utf-8")
const apointments= JSON.parse(content)
return apointments
}
async create(title: string, date: Date) {
const contents= await readFile("apointments.json", "utf-8")
const apointments= JSON.parse(contents)
// on générer un id d'une façon aléatoire et l'arrondir
let id= Math.floor(Math.random()*999)
// on va ajouter notre message
apointments[id]={id, title, date}
await writeFile("apointments.json",JSON.stringify(apointments))
}

}