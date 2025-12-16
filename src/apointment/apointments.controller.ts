import { Apointment } from './apointment.entity';
import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put } from '@nestjs/common';
import { ApointmentsService } from './apointments.service';
import { CreateApointmentDTO } from './dtos/create-apointment.dto';

@Controller('apointments')
export class ApointmentsController {

    constructor(private readonly apointmentsService: ApointmentsService) {

    }
    @Get()
        listMessages() {
            console.log("Message List");
            const apointments = this.apointmentsService.findAll()
            //return "List of Messages";
            return apointments;
            //
        }
 @Get("/:id")
    async getMessage(@Param("id") id: string) {
    const message = await this.apointmentsService.findOne(id)
    if (!message) {
    throw new NotFoundException("Le message n'existe pas")
    }
    return message
    }
    @Post()
    createMessage(@Body() body: CreateApointmentDTO) {
        console.log("Create Message");
        console.log(body.title);
        return this.apointmentsService.create(body.title,body.date);
    }
    @Put("/:id")
    updateMessage(@Param("id") id: string,@Body() body: Partial<CreateApointmentDTO>){
        this.apointmentsService.update(id,body);
        return body;
    }
    @Delete("/:id")
    deleteMessage(@Param("id") id: string){
        this.apointmentsService.delete(id);
    }



}
