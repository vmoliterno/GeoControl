import { Entity, PrimaryColumn, PrimaryGeneratedColumn ,Column, ManyToOne, OneToMany } from "typeorm";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { MeasurementDAO } from "@models/dao/MeasurementDAO";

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

    @ManyToOne(() => GatewayDAO, (gateway) => gateway.sensors, {
        lazy: true
    })
    gateway: Promise<GatewayDAO>;

    @OneToMany(() => MeasurementDAO, (measurement) => measurement.sensors, {
        cascade: true,
        eager: true,
        onDelete: "CASCADE",
    })
    measurements: MeasurementDAO[];
}