import { Injectable, NotFoundException } from "@nestjs/common";
import { UsinemakninraouensRepository } from "./usinemakninraouens.repository";
import { InjectRepository } from "@nestjs/typeorm";
import { Usinemakninraouen } from "./usinemakninraouen.entity";
import { Repository } from "typeorm";

@Injectable()
export class UsinemakninraouensService {
//usinemakninraouensRepository: UsinemakninraouensRepository
constructor(@InjectRepository(Usinemakninraouen) private readonly usinemakninraouensRepository: Repository<Usinemakninraouen>) {
//constructor(private readonly messagesRepository: MessagesRepository) {
//constructor() {
//this.messagesRepository = new MessagesRepository()
}
findOne(id: string) {
//return this.usinemakninraouensRepository.findOne(id)
return this.usinemakninraouensRepository.findOneById(id)

}

findAll() {
//return this.usinemakninraouensRepository.findAll()
return this.usinemakninraouensRepository.find()

}

async create(nom: string,status: boolean,dateConstruction: Date,nbrEmployee: number)  {
//return this.usinemakninraouensRepository.create(content)
let usine = this.usinemakninraouensRepository.create({nom,status,dateConstruction,nbrEmployee});
await this.usinemakninraouensRepository.save(usine);
//this.usinemakninraouensRepository.de
console.log(usine);

return usine;
//this.usinemakninraouensRepository.insert({content,status});
}
async update (id :string,usine:Partial<Usinemakninraouen>)
{
    const us=await this.findOne(id);
    if (!us)
        throw new NotFoundException("USINE not found");
    Object.assign(us,usine);
    await this.usinemakninraouensRepository.save(us);
}
async delete (id : string ){
    const us=await this.findOne(id);
if(!us)
    throw new NotFoundException("USINE not found ");
    await this.usinemakninraouensRepository.remove(us);
}
}