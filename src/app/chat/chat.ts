import { Component, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../api';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {
  ws: WebSocket | undefined;
  selectedMobile: string = '';
  yourNumber: string = '';
  newMessage = '';
  data: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: Api,
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) { }

  getAllMessages() {
    this.api.getMessages(this.yourNumber, this.selectedMobile).subscribe((response: any) => {
      if (response.status === "success") {
        this.data = response.messages;
        this.cdr.detectChanges();
        this.scrollToBottom();
        console.log("Previous Messages: ", this.data);
      } else {
        console.warn("⚠️ Failed to retrieve messages");
      }
    });
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const storedNumber = sessionStorage.getItem('yourNumber');
      if (!storedNumber) {
        this.router.navigate(['/register']);
        return;
      }

      this.yourNumber = storedNumber;
      const mobile = this.route.snapshot.paramMap.get('mobile');
      if (mobile) this.selectedMobile = mobile;
      this.connectWebSocket();
    }
    this.getAllMessages();
    this.scrollToBottom();
  }

  connectWebSocket() {
    this.ws = new WebSocket(this.api.websocketUrl + 'ws/' + this.yourNumber);

    this.ws.onopen = () => console.log("✅ Connected to WebSocket");

    this.ws.onmessage = (event) => {
      console.log("WebSocket message received:", event.data);
      this.ngZone.run(() => {
        const msg = event.data;
        this.data = [
          ...this.data,
          { from: this.selectedMobile, to: this.yourNumber, message: msg },
        ];

        this.cdr.detectChanges();
        setTimeout(() => this.scrollToBottom(), 50);
      });
    };
    ;

    this.ws.onerror = (error) => console.error("❌ WebSocket error:", error);
    this.ws.onclose = () => console.log("🔌 WebSocket closed");
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    const messageObj = {
      from: String(this.yourNumber),
      to: String(this.selectedMobile),
      message: this.newMessage.trim(),
    };

    // local update immediately
    this.data = [...this.data, messageObj]; // 👈 immutable update
    this.scrollToBottom();

    // send to backend
    this.api.sendMessage(messageObj).subscribe((response: any) => {
      if (response.status === "success") {
        console.log("✅ Message sent successfully");
      } else {
        console.warn("⚠️ Message not delivered");
      }
    });

    this.newMessage = '';
  }

  scrollToBottom() {
    if (!isPlatformBrowser(this.platformId)) return;

    setTimeout(() => {
      const chatContainer = document.getElementById('chat-container');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  }
}
