import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn} from "typeorm";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import { SensorDAO } from "@models/dao/SensorDAO";

@Entity("gateways")
export class GatewayDAO {
  @PrimaryGeneratedColumn()
    id: number

  @Column({ nullable: false })
  macAddress: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => NetworkDAO, (network) => network.gateways, {
    onDelete: "CASCADE"
  })
  @JoinColumn({ name: "NetworkId" })
  network: NetworkDAO;

  @OneToMany(()=> SensorDAO, (sensor) => sensor.gateway, { 
    cascade: true,
    eager: true,
    onDelete: "CASCADE",
  })
  sensors: SensorDAO[];
}


