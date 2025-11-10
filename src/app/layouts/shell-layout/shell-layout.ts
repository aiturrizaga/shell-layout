import { Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { Sidenav } from "../../components/sidenav/sidenav";

@Component({
  selector: 'wow-shell-layout',
  imports: [
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    Sidenav
  ],
  templateUrl: './shell-layout.html',
  styles: `
    .shell-container {
      overflow: hidden;
      overscroll-behavior: none;
    }

    mat-toolbar {
      position: relative;
      z-index: 5;
    }

    .content {
      padding: 0 24px 0 24px;
      background-color: #fafafa;
      // grid-area: main;
      // min-width: 0;
      // position: relative;
      // overflow: auto;
      // height: 100vh;
      // max-height: 100vh;
    }

    mat-sidenav-container {
      height: 100vh;
    }

    mat-sidenav {
      background-color: #fafafa;
      display: flex;
      flex-direction: column;
      height: 100vh;
      transition: width .3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 1px 0 rgba(0,0,0,0.1);
      border-radius: 0;
      overflow-x: hidden;
    }
  `,
})
export class ShellLayout {
  collapsed = signal<boolean>(false);
  sideNavWidth = computed(() => this.collapsed() ? '68px' : '256px');
}
