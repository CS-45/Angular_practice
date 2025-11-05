import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular_practice';
  count=0;

   handlerBtn(val:string){
    if(val==='minus'&& this.count>0){
      this.count=this.count-1;
    }
    else if(val==='plus'){
      this.count=this.count+1;
    }
    else{
      this.count=0;
    }
   }
}
