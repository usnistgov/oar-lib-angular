import { NgModule }     from '@angular/core';
import { CommonModule } from '@angular/common';
import { PushingSidebarComponent } from './pushingsidebar.component';
import { SlideoutColumnComponent } from './slideoutcol.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

/**
 * a module providing components used to build a wizard interface.
 */
@NgModule({
    imports: [
        CommonModule,
        FontAwesomeModule
    ],
    declarations: [
        PushingSidebarComponent,
        SlideoutColumnComponent
    ],
    providers: [ ],
    exports: [
        PushingSidebarComponent,
        SlideoutColumnComponent
    ]
})
export class WizardModule { }

