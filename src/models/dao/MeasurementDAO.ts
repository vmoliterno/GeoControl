import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { SensorDAO } from "@models/dao/SensorDAO";



@Entity("measurements")
export class MeasurementDAO {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ nullable: false })
    createdAt: Date;
    @Column({ type: "float", nullable: false })
    //@Column({ nullable: false })
    value: number;
    @Column({ nullable: true })
    isOutlier: boolean;
    
    

    @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements, {
        onDelete: "CASCADE"
    })
    @JoinColumn({ name: "sensorId" })
    sensor : SensorDAO;

}
