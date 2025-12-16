import { IsDateString, IsString } from "class-validator";

export class CreateApointmentDTO {
    @IsString()
    title: string;
    @IsDateString()
    date: Date;
}