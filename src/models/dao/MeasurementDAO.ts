import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("measurements")
export class MeasurementDAO {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ nullable: false })
    createdAt: Date;
    @Column({ nullable: false })
    value: number;
    @Column({ nullable: true })
    isOutlier: boolean;
    
    /*@ManyToOne(() => SensorDAO, sensor => sensor.measurements, { nullable: false })
    @JoinColumn({ name: "sensorId" }) 
    sensor: SensorDAO;*/

    /*@ManyToOne(() => SensorDAO, sensor => sensor.measurements)
    sensor:sensor*/

    @Column({ nullable: false })
    sensorId: string;

}
