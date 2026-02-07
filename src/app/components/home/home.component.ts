import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  images = [
    { src: 'assets/images/img1.jpg', alt: 'Image 1' },
    { src: 'assets/images/img2.jpg', alt: 'Image 2' },
    { src: 'assets/images/img3.jpg', alt: 'Image 3' }
  ];
  currentImageIndex = 0;

  ngOnInit(): void {
    // Simple carousel - change image every 3 seconds
    setInterval(() => {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
    }, 3000);
  }
}
