import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";

@Entity("networks")
export class NetworkDAO {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({nullable: false})
    code: string;

    @Column({nullable: true})
    name: string;

    @Column({nullable: true})
    description: string;
/*
    @OneToMany(() => GatewayDAO, (gateway) => gateway.network {
    cascade: true,
    eager: true,})
    gateways: GatewayDAO[]
*/
}