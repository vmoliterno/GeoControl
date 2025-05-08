import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
import { SensorDAO } from "@models/dao/SensorDAO";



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
    
    

    @ManyToOne(() => SensorDAO, (sensor) => sensor.measurements,{
        lazy: true
    })
    sensor : Promise<SensorDAO>;

    

}
