import { Gateway } from "@models/dto/Gateway";
import { Entity, PrimaryColumn, PrimaryGeneratedColumn ,Column, ManyToOne, OneToMany } from "typeorm";

@Entity("sensors")
export class SensorDAO {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false })
    macAddress: string;

    @Column({ nullable: true })
    name: string;

    @Column({ nullable: true })
    description: string;

    @Column({ nullable: true })
    variable: string;

    @Column({ nullable: true })
    unit: string;
/*
    @ManyToOne(() => GatewayDAO, (gateway) => gateway.id)
    gatewayID: GatewayDAO;

    @OneToMany(() => MeasurementDAO, (measurement) => measurement.id)
    measurements: MeasurementDAO[];
*/
}