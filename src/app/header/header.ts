import { CommonModule } from '@angular/common';
import { HttpClient,  } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateService,TranslatePipe,TranslateModule} from '@ngx-translate/core';








@Component({
  selector: 'app-header',
  imports: [RouterModule,TranslateModule,  CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})



export class Header {

public kc:string="assets/kc.png";

public mobileMenu = false;

theme = 'light';
selectedLanguage: string = "ka";


constructor(private translate: TranslateService) {
  this.translate.setDefaultLang(this.selectedLanguage);
}


switchLanguage(language: string) {
  this.translate.use(language);
   this.langMenuOpen = false;
}

langMenuOpen = false;

toggleLangMenu() {
  this.langMenuOpen = !this.langMenuOpen;
}





menuOpen = false;

toggleMenu() {
    this.menuOpen = !this.menuOpen;
}

closeMenu() {
    this.menuOpen = false;
}

selectOption(lang: string) {
    this.switchLanguage(lang);
    this.closeMenu();  
}




toggleMobileMenu() {
    this.mobileMenu = !this.mobileMenu;
}

closeMobileMenu() {
    this.mobileMenu = false;
    this.langMenuOpen = false;
}

openLang() {
    this.langMenuOpen = !this.langMenuOpen;
}

selectLang(lang: string) {
    this.switchLanguage(lang);
    this.closeMobileMenu();
}






 ngOnInit() {
    if (typeof document !== 'undefined') {
      const mode = localStorage.getItem('theme');
      if (mode === 'dark') {
        document.body.classList.add('dark-mode');
        this.theme = 'dark';
      }
    }
  }



  
  toggleDarkMode() {
    if (typeof document === 'undefined') return;

    const body = document.body;
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
      this.theme = 'dark';
    } else {
      localStorage.setItem('theme', 'light');
      this.theme = 'light';
    }
  }






  public img:string = 'assets/icon.png';
    public images: string[] = [
    'assets/natia.jpg',
    'assets/natia1.jpg'
  ];


   public ice: string[] = [
    'assets/sweet.png',
    'assets/ice.png',
    'assets/ice1.png',
     'assets/sweet11.png',
    'assets/sweet22.png',
    'assets/table.png',
  ];


  public hotel: string[] = [
    'assets/hot.png',
    'assets/1.png',
    'assets/2.png',
    'assets/book.png',
   
  ];

  public shoping: string[] = [
    'assets/shop.png',
    'assets/book.png',
    'assets/shopp.png',
  

    
  ];

public restoranimg:string[]=[
   'assets/res.png',
   'assets/by.png',
    'assets/kalata.png',
   

]

  public currentIndex: number = 0;
  currentIndex1 = 0;

 public Index2: number = 0;

  next1(): void {
    this.currentIndex1 = (this.currentIndex1 + 1) % this.shoping.length;
  }

  prev1(): void {
    this.currentIndex1 =
      (this.currentIndex1 - 1 + this.shoping.length) % this.shoping.length;
  }


  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }



   public Index: number = 0;


  hotprev(){
      this.Index = (this.Index - 1 + this.ice.length) % this.ice.length;
  }
  hotnext(){
    this.Index2 = (this.Index2+ 1) % this.shoping.length;
  }
prev() {
  this.Index = (this.Index - 1 + this.ice.length) % this.ice.length;
}

next() {
  this.Index = (this.Index + 1) % this.ice.length;
}



  Indexres: number = 0;

  resNext(): void {
    this.Indexres++;

    if (this.Indexres >= this.restoranimg.length) {
      this.Indexres = 0;
    }
  }

  resPrev(): void {
    this.Indexres--;

    if (this.Indexres < 0) {
      this.Indexres = this.restoranimg.length - 1;
    }
  }

}
