import { ChangeDetectorRef, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../api';
import { CommonModule, isPlatformBrowser } from '@angular/common';


@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './messages.html',
  styleUrls: ['./messages.css'],
})
export class Messages implements OnInit {
  yourNumber?: string;
  allMobiles: any[] = [];
  loading = false;
  error: string | null = null;
  constructor(
    private router: Router,
    private api: Api,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const storedNumber = sessionStorage.getItem('yourNumber');
      if (storedNumber) {
        this.yourNumber = storedNumber;
      } else {
        this.router.navigate(['/register']);
      }
    }
  }

  ngOnInit() {
    this.getAllMobiles();
  }

  getAllMobiles() {
    this.api.getListUsers().subscribe((response: any) => {
      if (response.status === "success") {
        this.allMobiles = response.users;
        this.allMobiles = this.allMobiles.filter(mobile => mobile !== this.yourNumber);
        this.cdr.detectChanges();
      } else {
        this.allMobiles = [];
        this.error = response.message || 'Failed to load users or no users registered.';
      }
    });
  }

  selectMobile(mobile: any) {
    mobile = String(mobile);
    this.router.navigate(['/chat', mobile]);
  }

}
