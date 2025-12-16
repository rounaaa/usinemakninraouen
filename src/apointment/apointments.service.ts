import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Apointment } from './apointment.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ApointmentsService {
constructor(@InjectRepository(Apointment) private readonly apointmentsRepository: Repository<Apointment>) {

}
findOne(id: string) {
//return this.messagesRepository.findOne(id)
return this.apointmentsRepository.findOneById(id)

}
findAll() {
//return this.messagesRepository.findAll()
return this.apointmentsRepository.find()

}
async create(title: string,date: Date) {
//return this.messagesRepository.create(content)
let apointment = this.apointmentsRepository.create({title,date});
await this.apointmentsRepository.save(apointment);
//this.messagesRepository.de
console.log(apointment);

return apointment;
//this.messagesRepository.insert({content,status});
}
async update (id :string,apointment:Partial<Apointment>)
{
    const apo=await this.findOne(id);
    if (!apo)
        throw new NotFoundException("message not found");
    Object.assign(apo,apointment);
    await this.apointmentsRepository.save(apo);

}
async delete (id : string ){
    const msg=await this.findOne(id);
if(!msg)
    throw new NotFoundException("message not found ");
    await this.apointmentsRepository.remove(msg);
}   
async findAllSorted(): Promise<Apointment[]> {
    return await this.apointmentsRepository.find({
        order: {
            date: 'ASC',
        },
    });         
  }

}
