import { Entity, ObjectIdColumn, ObjectId, Column, BeforeInsert, AfterInsert, CreateDateColumn } from 'typeorm';

@Entity()
export class Apointment {
@ObjectIdColumn()
_id: ObjectId;
@Column()
title: string;
@Column()
date: Date;
@CreateDateColumn()
createdAt: Date;

@BeforeInsert()
ajout() {
    console.log(" rendez-vous ajouté");
}

@AfterInsert()
recuperer() {
    console.log("Message inserted" );
}

}