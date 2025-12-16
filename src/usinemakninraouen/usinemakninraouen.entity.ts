import { Entity, ObjectIdColumn, ObjectId, Column, BeforeInsert, AfterInsert } from 'typeorm';

@Entity()
export class Usinemakninraouen {
@ObjectIdColumn()
_id: ObjectId;
@Column()
nom: string;
@Column()
status: boolean;
@Column()
dateConstruction: Date;
@Column()
nbrEmployee: number;

 
@BeforeInsert()
IncrementerEmployees() {
        this.nbrEmployee += 10;
  
}

/*
@AfterInsert()
logInsert() {
    console.log("Message inserted with id: " + this._id);
}
*/
}