import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonContent, IonButton, IonFooter, IonIcon } from "@ionic/angular/standalone";
import { register } from 'swiper/element/bundle';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { globeOutline } from 'ionicons/icons'
import { addIcons } from 'ionicons';
import { RouterLink } from '@angular/router';


register();


@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    IonFooter, IonButton, IonContent, IonIcon, RouterLink,
    NzButtonModule
  ],
  templateUrl: './start-page.html',
  styleUrl: './start-page.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class StartPageComponent {

  constructor() {
    addIcons({ globeOutline })
  }

  slides = [
    {
      title: 'Learn English Fluently',
      subTitle: 'Intensive conversation course with qualified instructors — online and in-person sessions',
    },
    {
      title: 'Top Scores in the SAT Exam',
      subTitle: 'Focused curriculum, practice tests, and monthly follow-ups to improve your scores',
    },
    {
      title: 'TOEFL & IELTS Courses',
      subTitle: 'Develop all four skills: listening, speaking, reading, and writing — with flexible schedules',
    },
    {
      title: 'Online Courses with Regular Assessments',
      subTitle: 'Flexible materials and periodic evaluation to track your progress step by step',
    },
  ];
}
