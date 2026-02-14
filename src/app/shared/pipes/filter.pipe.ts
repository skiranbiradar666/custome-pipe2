import { Pipe, PipeTransform } from '@angular/core';
import { Iplayers } from '../model/players';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

   transform(playersArr : Array<Iplayers>, searchValue : string) : Array<Iplayers> {


    if(!searchValue){
      return playersArr
    }


     return playersArr.filter(p =>{
      return (p.team.concat(p.name).concat(p.testrun.toString()).concat(p.yearDebut.toString())).toLowerCase().includes(searchValue.toLowerCase())
      // return p.team.toLocaleLowerCase().includes('ind')

      //  const value = searchValue.toLowerCase();

    // return playersArr.filter(p =>
    //   p.name.toLowerCase().includes(value) ||        // search by name
    //   p.team.toLowerCase().includes(value) ||        // search by team
    //   p.yearDebut.toString().includes(value) ||      // search by year
    //   p.testrun.toString().includes(value)           // search by runs
    });
  }

  

}
