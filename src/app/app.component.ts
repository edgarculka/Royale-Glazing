import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  navigations = [
    {
      NavigateTo: "",
      Title: "Home"
    },
    {
      NavigateTo: "Windows",
      Title: "Windows"
    },
    {
      NavigateTo: "DoorsPatios",
      Title: "Doors / Pations"
    },
    {
      NavigateTo: "Conservatories",
      Title: "Conservatories"
    },
    {
      Title: "Galleries",
      SubPages: [
        {
          NavigateTo: "Galleries/Conservatories",
          Title: "Conservatories gallery"
        },
        {
          NavigateTo: "Galleries/Doors",
          Title: "Doors gallery"
        },
        {
          NavigateTo: "Galleries/Factory",
          Title: "Factory gallery"
        },
        {
          NavigateTo: "Galleries/FrostedGlass",
          Title: "Frosted glass gallery"
        },
        {
          NavigateTo: "Galleries/Windows",
          Title: "Windows gallery"
        }
      ]
    },
    {
      NavigateTo: "Testimonials",
      Title: "Testimonials"
    },
    {
      NavigateTo: "ContactUs",
      Title: "Contact us"
    }
  ];
  title = 'Royale-Glazing';
}
