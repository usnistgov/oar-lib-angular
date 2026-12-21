import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { PushingSidebarComponent } from './pushingsidebar.component';
import { WizardModule } from './wizard.module';

@Component({
    selector: 'test-cmp',
    template: `
        <h3>Wizard Panel</h3>
        <oar-pushing-sidebar>
            <div class="main-content">
                <p>Main Content.</p>
                <p>
                    The request has been fulfilled and resulted in a new
                    resource being created. The newly created resource can be
                    referenced by the URI(s) returned in the entity of the
                    response.
                </p>
                <p>A 201 response MAY contain an ETag response header field.</p>
            </div>

            <div class="sidebar-content">
                <p>Help Content</p>
                <p>We should try to make this as <i>helpful</i> as possible.</p>
            </div>
        </oar-pushing-sidebar>
    `,
})
class TestComponent {}

describe('PushingSidebarComponent', () => {
    let component: TestComponent;
    let fixture: ComponentFixture<TestComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [WizardModule, BrowserAnimationsModule],
            declarations: [TestComponent],
        }).compileComponents();

        // Mock the container width before Angular runs change detection.
        jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(
            800,
        );

        fixture = TestBed.createComponent(TestComponent);
        component = fixture.componentInstance;

        fixture.detectChanges();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('displays as a panel', () => {
        expect(component).toBeDefined();

        const compiled = fixture.nativeElement as HTMLElement;

        expect(compiled.querySelector('h3')?.textContent).toBe('Wizard Panel');

        expect(compiled.querySelector('oar-pushing-sidebar')).toBeTruthy();
    });
});
