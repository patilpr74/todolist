import { Component } from '@angular/core';

@Component({
  selector: 'app-two-way-binding',
  templateUrl: './two-way-binding.component.html',
  styleUrls: ['./two-way-binding.component.scss']
})
export class TwoWayBindingComponent {
  customer = {
    name: '',
    gender: '',
    age: 0,
    country: '',
    color: '#000000',
    email: '',
    agreed: false
  };

  clearForm() {
    this.customer = {
      name: '',
      gender: '',
      age: 0,
      country: '',
      color: '#000000',
      email: '',
      agreed: false
    };
  }
}
