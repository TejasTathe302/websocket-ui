import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Api } from '../api';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  form: any;
  gettingReady = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private api: Api,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.form = this.fb.group({
      mobile: [
        '',
        [Validators.required, Validators.pattern(/^[0-9]{7,15}$/)],
      ],
    });
  }

  get mobileControl() {
    return this.form.get('mobile');
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.gettingReady = true;

    this.api.registerUser(this.form.value.mobile).subscribe((res:any)=>{
      if (res.status =="success"){
        this.gettingReady = false;
        sessionStorage.setItem('yourNumber', res.mobile);
        if (isPlatformBrowser(this.platformId)) {
          this.router.navigate(['/home']);
        }
      }
      else{
        this.gettingReady = false;
        alert(res.message);
      }
    });
  }
}
  