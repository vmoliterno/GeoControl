import { MeasurementDAO } from "@models/dao/MeasurementDAO";
import { Stats as StatsDTO } from "@models/dto/Stats";


export function computeMeasurementsStats(measurements:MeasurementDAO[],value?:number):StatsDTO{
    const values= measurements.map((measurement) => measurement.value);
    if(value!==undefined && value!==null){
        values.push(value);
    }
    const n=values.length;

    if(n===0){
        /*return {
            mean:0,
            variance:0,
            upperThreshold:0,
            lowerThreshold:0,
            startDate:undefined,
            endDate:undefined
        }*/
       return undefined;
    }

    const mean=values.reduce((acc, value) => acc + value, 0)/n;
    const variance=values.reduce((acc, value) => acc + Math.pow(value-mean,2),0)/n;
    const upperThreshold=mean+2*Math.sqrt(variance);
    const lowerThreshold=mean-2*Math.sqrt(variance);
    const dates=measurements.map((measurement) => measurement.createdAt.getTime());
    const minDate = new Date(Math.min(...dates));
    const maxDate = new Date(Math.max(...dates));
    //da fare l'isOutlier

  return {
    startDate: minDate,
    endDate: maxDate,
    mean,
    variance,
    upperThreshold,
    lowerThreshold    
  };
    
}

export function isOutlier(
  value: number,
  stats: StatsDTO
): boolean {
    if (value === undefined || value === null) {
        return false;
    }
  const { upperThreshold, lowerThreshold } = stats;

  return value > upperThreshold || value < lowerThreshold;
}