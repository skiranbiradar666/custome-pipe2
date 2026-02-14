import { Pipe, PipeTransform } from "@angular/core";



@Pipe({
    name : 'summaryByWords'
})
export class SummaryByWordsPipe implements PipeTransform{

    transform(value: string, limit : number = 30) {

        if(value.length === 0){
            return ''
        }

        return value.trim().split(' ').slice(0, limit).join(' ') + '...'
        
    }
}