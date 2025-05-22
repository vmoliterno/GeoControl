import { Entity, PrimaryGeneratedColumn ,Column, ManyToOne, OneToMany, JoinColumn } from "typeorm";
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
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "gatewayId" })
    gateway: GatewayDAO;

    @OneToMany(() => MeasurementDAO, (measurement) => measurement.sensor, {
        cascade: true,
        eager: true,
        onDelete: "CASCADE",
    })
    measurements: MeasurementDAO[];
}