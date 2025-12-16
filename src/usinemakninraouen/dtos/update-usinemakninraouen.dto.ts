import { IsBoolean, IsDateString, IsInt, IsNumber, IsString, Max, Min } from "class-validator";

export class UpdateUsinemakninraouenDTO {
    @IsString()
    nom: string;
    @IsBoolean()
    status: boolean;
    @IsDateString()
    dateConstruction: Date;
    @IsInt()
    @Min(1)
    @Max(100)
    nbrEmployee: number;
}