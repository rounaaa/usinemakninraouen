import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, UseInterceptors } from '@nestjs/common';
import { CreateUsinemakninraouenDTO } from './dtos/create-usinemakninraouen.dto';   
import { UsinemakninraouensService } from './usinemakninraouens.service';
import { UpdateUsinemakninraouenDTO } from './dtos/update-usinemakninraouen.dto';
import { UsinemakninraouenInterceptor } from './usinemakninraouen.interceptor';
@Controller('usinemakninraouens')
@UseInterceptors(UsinemakninraouenInterceptor)
export class UsinemakninraouensController {
    //messagesService: MessagesService
    constructor(private readonly usinemakninraouensService: UsinemakninraouensService) {
    //this.messagesService = new MessagesService()
    }
    @Get()
    listUsines() {
        console.log("Usine List");
        const usines = this.usinemakninraouensService.findAll()
        return usines;
        
    }
   
   @Get("/:id")
    async getUsine(@Param("id") id: string) {
    const usine = await this.usinemakninraouensService.findOne(id)
    if (!usine) {
    throw new NotFoundException("L'Usine n'existe pas")
    }
    return usine
    }
    @Post()
    createUsine(@Body() body: CreateUsinemakninraouenDTO) {
        console.log("Create usine");
        console.log(body.nom);
        return this.usinemakninraouensService.create(body.nom,body.status,body.dateConstruction,body.nbrEmployee);
    }
    @Put("/:id")
    updateUsine(@Param("id") id: string,@Body() body: Partial<UpdateUsinemakninraouenDTO>){
        this.usinemakninraouensService.update(id,body);
        return body;
    }
    @Delete("/:id")
    deleteUsine(@Param("id") id: string){
        this.usinemakninraouensService.delete(id);
    }
    
}
